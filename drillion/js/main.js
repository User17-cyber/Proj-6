/* DRILLION screens: title -> 7 x (prompt, result + drill) -> dive log.
   Points are drill power: every 100 points breaks through to the next zone,
   and each prompt comes from the zone the drill has reached. Each prompt has 25 seconds of fuel. */
(function () {
  'use strict';
  const D = window.DRILLION, E = D.engine, art = D.art, sfx = D.sfx;
  const $ = (id) => document.getElementById(id);
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TURNS = 7;
  const TIME_LIMIT = 25; // seconds of fuel per prompt

  const store = {
    get(k, d) { try { const v = localStorage.getItem('drillion:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('drillion:' + k, JSON.stringify(v)); } catch (e) { /* storage blocked: fine */ } },
  };

  const TIER_LEVEL = { common: 1, uncommon: 2, rare: 3, epic: 4, legendary: 5 };
  const EMOJI = { common: '🪙', uncommon: '💚', rare: '🔷', epic: '💎', legendary: '👑', junk: '🪨', timeout: '⌛' };
  const screens = ['title', 'prompt', 'result', 'end'];
  const m = E.fmtD;
  const SHORT = { TOPSOIL: 'SOIL', 'THE CRUST': 'CRUST', 'UPPER MANTLE': 'UP MANTLE', 'LOWER MANTLE': 'LO MANTLE', 'OUTER CORE': 'OUT CORE', 'INNER CORE': 'IN CORE', 'THE FAR SIDE': 'FAR SIDE' };
  const shortZone = (name) => SHORT[name] || name;
  // Points for a drill position (inverse of E.posFor), used for the live depth readout.
  function ptsAt(z) {
    if (z <= 0) return 0;
    if (z >= E.ZONES.length) return E.CHINA_PTS;
    const zone = E.ZONES[Math.floor(z)];
    return zone.minPts + (z - zone.index) * zone.pts;
  }
  // Rough real temperatures (°C) by depth below the surface, in km.
  const TEMPS = [[0, 15], [35, 600], [660, 1900], [2890, 3700], [5150, 5000], [6371, 5400]];
  function tempAt(km) {
    for (let i = 1; i < TEMPS.length; i++) if (km <= TEMPS[i][0]) { const [a, ta] = TEMPS[i - 1], [b, tb] = TEMPS[i]; return ta + (tb - ta) * (km - a) / (b - a); }
    return 5400;
  }
  const below = (drilled) => Math.min(drilled, E.EARTH_D - drilled); // depth under the surface: climbs back to 0 on the far side

  const state = { screen: 'title', turn: 0, prompts: [], results: [], total: 0, used: new Set(), drilling: false };

  // ---------- helpers ----------
  function show(name) {
    state.screen = name;
    screens.forEach((s) => { $('screen-' + s).hidden = s !== name; });
  }
  function setTrack() {
    const t = $('track');
    t.innerHTML = '';
    const here = state.screen === 'title' ? -1 : E.zoneFor(state.total).index;
    E.ZONES.forEach((z, i) => {
      const dot = document.createElement('i');
      if (i < here || state.total >= E.MAX_PTS) dot.className = 'done';
      else if (i === here) dot.className = 'now';
      dot.title = z.name;
      t.appendChild(dot);
    });
  }
  const setHud = () => { $('hud-score').textContent = String(state.total); };
  let lastHud = '';
  function onFrame(z) {
    const d = below(E.depthFor(ptsAt(z)));
    const temp = Math.round(tempAt(d / 1000) / (d < 1000 ? 1 : 10)) * (d < 1000 ? 1 : 10);
    const text = `${m(d)} · ${temp.toLocaleString('en-US')}°C`;
    if (text !== lastHud) { lastHud = text; $('hud-depth').textContent = text; }
  }
  function typewrite(el, text, done) {
    el.classList.remove('done');
    if (reduced) { el.textContent = text; el.classList.add('done'); if (done) done(); return; }
    let n = 0;
    el.textContent = '';
    const step = () => {
      n += 2;
      el.textContent = text.slice(0, n);
      if (n < text.length) setTimeout(step, 22); else { el.classList.add('done'); if (done) done(); }
    };
    step();
  }
  function snapshot() {
    return {
      screen: state.screen, turn: state.turn, total: state.total, used: [...state.used], results: state.results,
      prompts: state.prompts.map((p) => ({ z: p.zone.index, key: p.key })),
    };
  }
  const focus = (el) => { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } };

  // ---------- fuel timer ----------
  // Starts once the prompt is fully on screen. Retries don't reset it.
  let timer = null, deadline = 0, lastSec = 0;
  function stopTimer() { if (timer) clearInterval(timer); timer = null; }
  function drawTimer(left) {
    const sec = Math.ceil(left / 1000);
    $('o2-fill').style.width = (left / (TIME_LIMIT * 1000) * 100) + '%';
    $('o2-text').textContent = sec + 's';
    $('o2').classList.toggle('low', sec <= 8);
    return sec;
  }
  function startTimer() {
    stopTimer();
    deadline = performance.now() + TIME_LIMIT * 1000;
    lastSec = TIME_LIMIT;
    drawTimer(TIME_LIMIT * 1000);
    timer = setInterval(() => {
      if (state.screen !== 'prompt') { stopTimer(); return; }
      const left = Math.max(0, deadline - performance.now());
      const sec = drawTimer(left);
      if (sec !== lastSec) {
        lastSec = sec;
        if (sec <= 5 && sec > 0) sfx.warn();
        if (sec === 10 || sec === 5) $('live').textContent = `${sec} seconds of fuel left.`;
      }
      if (left <= 0) { stopTimer(); outOfAir(); }
    }, 100);
  }
  function outOfAir() {
    if (state.screen !== 'prompt') return;
    record(state.prompts[state.turn], '', { status: 'timeout', points: 0, tier: E.tierFor(0) });
  }

  // ---------- title ----------
  function renderTitle() {
    const logo = $('logo');
    logo.innerHTML = '';
    [...'DRILLION'].forEach((ch, i) => {
      const s = document.createElement('span');
      s.textContent = ch; s.style.animationDelay = (i * 0.12) + 's';
      s.setAttribute('aria-hidden', 'true');
      logo.appendChild(s);
    });
    const best = store.get('bestDepth', 0);
    $('best').textContent = best ? `Record: ${m(best)}` : '';
  }

  // ---------- dive ----------
  function startDive() {
    sfx.unlock();
    state.turn = 0; state.prompts = []; state.results = []; state.total = 0; state.used = new Set();
    ask(true);
  }

  function ask(fromSurface) {
    let p = state.prompts[state.turn];
    if (!p) {
      const history = store.get('history', []);
      p = E.promptFor(E.zoneFor(state.total).index, history, state.prompts.map((x) => x.key));
      state.prompts[state.turn] = p;
      store.set('history', history.concat(p.key).slice(-84));
    }
    show('prompt'); setTrack(); setHud();
    $('z-name').textContent = state.total >= E.CHINA_PTS ? 'CHINA · BONUS' : p.zone.name;
    $('z-count').textContent = `${state.turn + 1}/${TURNS}`;
    const input = $('answer');
    input.value = ''; input.disabled = true; $('drop').disabled = true; $('skip').disabled = true;
    $('msg').textContent = '';
    stopTimer(); drawTimer(TIME_LIMIT * 1000);
    $('prompt').textContent = fromSurface ? 'Drilling…' : '';
    $('prompt').classList.remove('done');
    const arrive = () => {
      sfx.ping();
      $('live').textContent = `${p.zone.name}. ${p.text}`;
      typewrite($('prompt'), p.text, () => {
        input.disabled = false; $('drop').disabled = false; $('skip').disabled = false;
        focus(input);
        startTimer();
      });
    };
    if (fromSurface) { sfx.dive(); art.moveTo(0, 2400, arrive); } else arrive();
  }

  function submit(e) {
    if (e) e.preventDefault();
    if (state.screen !== 'prompt' || $('answer').disabled) return;
    const p = state.prompts[state.turn];
    const r = E.judge(p, $('answer').value, state.used);
    if (r.status === 'retry') {
      sfx.retry();
      $('msg').textContent = r.message;
      const f = $('answer'); f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake');
      return;
    }
    record(p, $('answer').value, r);
  }

  function skip() {
    if (state.screen !== 'prompt' || $('skip').disabled) return;
    record(state.prompts[state.turn], '', { status: 'skip', points: 0, tier: E.tierFor(0) });
  }

  function record(p, input, r) {
    stopTimer();
    const before = state.total, after = Math.min(E.MAX_PTS, before + (r.points || 0));
    const label = r.status === 'timeout' ? 'OUT OF FUEL' : r.status === 'skip' ? 'SKIPPED' : r.tier.label;
    const res = {
      key: p.key, text: p.text, zone: p.zone.name, zoneIndex: p.zone.index, input: input.trim(), status: r.status,
      name: r.entity ? r.entity.name : '', points: r.points || 0, tier: r.tier.id, tierLabel: label,
      share: r.share || 0, why: r.message || '',
      before, after, depthBefore: E.depthFor(before), depthAfter: E.depthFor(after),
    };
    if (r.status === 'ok') state.used.add(r.entity.id);
    state.results[state.turn] = res;
    state.total = after;
    showResult(state.turn, true);
  }

  function showResult(i, fresh) {
    const p = state.prompts[i], res = state.results[i];
    show('result'); setTrack(); setHud();
    art.drawIcon($('icon'), res.tier);
    const pts = $('r-points'), badge = $('r-badge'), note = $('r-note');
    $('r-answer').textContent = res.status === 'ok' || res.status === 'wrong' ? res.name : '—';
    pts.className = 'points t-' + res.tier;
    badge.className = 'badge t-' + res.tier;
    badge.textContent = res.tierLabel;
    const stayed = res.before >= E.CHINA_PTS ? 'No bonus.' : 'The drill didn\u2019t move.';
    if (res.status === 'ok') {
      const pct = res.share < 1 ? 'Fewer than 1%' : `About ${Math.round(res.share)}%`;
      note.textContent = `${pct} of diggers would say this. ` + (res.before >= E.CHINA_PTS ? 'Bonus points!' : `Drilled ${m(res.depthAfter - res.depthBefore)}.`);
      note.className = '';
    } else {
      note.textContent = res.status === 'wrong' ? `${res.why} ${stayed}` : res.status === 'timeout' ? `The ${TIME_LIMIT} seconds ran out. ${stayed}` : stayed;
      note.className = res.status === 'skip' ? 'muted' : 'why';
    }
    const zc = $('r-zonechange');
    const zBefore = E.zoneFor(res.before), zAfter = E.zoneFor(res.after);
    const toChina = res.after >= E.CHINA_PTS && res.before < E.CHINA_PTS;
    if (toChina) { zc.hidden = false; zc.textContent = 'You dug all the way to China!'; } else if (zAfter !== zBefore && res.after < E.CHINA_PTS) { zc.hidden = false; zc.textContent = `Breakthrough! Now in ${zAfter.name}.`; } else zc.hidden = true;

    const mine = p.valid.find((e) => e.name === res.name) || null;
    const rv = E.reveal(p, res.status === 'ok' ? mine : null);
    const best = rv.rare[0] || rv.common[0];
    $('r-rare').textContent = best ? `Rarest answer: ${best.name} (${best.points} pts)` : '';
    $('live').textContent = `${res.name || res.tierLabel}: ${res.points} points. ${note.textContent}`;

    const nextBtn = $('next');
    const label = i === TURNS - 1 ? 'SEE YOUR DIVE ▼' : 'NEXT ▼';
    const ready = () => { state.drilling = false; nextBtn.disabled = false; nextBtn.textContent = label; focus(nextBtn); };
    if (fresh) {
      if (res.status === 'ok') { sfx.good(TIER_LEVEL[res.tier] || 1); art.celebrate(TIER_LEVEL[res.tier] || 1, res.points); pop(pts, res.tier); } else sfx.bad();
      tally(pts, res.points);
      if (res.points > 0) {
        state.drilling = true;
        nextBtn.disabled = true; nextBtn.textContent = 'DRILLING…';
        setTimeout(() => sfx.dive(), 250);
        art.moveTo(E.posFor(res.after), 500 + res.points * 16, () => {
          if (toChina) arriveInChina(); else if (!zc.hidden) { sfx.good(5); art.celebrate(3, 0); }
          ready();
        });
      } else ready();
    } else {
      pts.textContent = '+' + res.points;
      art.jump(E.posFor(res.after));
      ready();
    }
  }

  // Bounce the points and badge on a good answer.
  function pop(el, tier) {
    if (reduced) return;
    [el, $('r-badge'), $('icon')].forEach((x) => { x.classList.remove('pop', 'shine'); void x.offsetWidth; x.classList.add('pop'); });
    if (tier === 'epic' || tier === 'legendary') $('r-badge').classList.add('shine');
    // Rare or better: shake the whole screen, harder for better answers.
    const quake = { rare: 'quake', epic: 'quake-2', legendary: 'quake-3' }[tier];
    if (quake) { const c = document.querySelector('.cabinet'); c.classList.remove('quake', 'quake-2', 'quake-3'); void c.offsetWidth; c.classList.add(quake); }
  }
  // Breaking out on the far side: the view flips over, because China is upside down from here.
  function arriveInChina() {
    sfx.fanfare();
    const cv = $('scene');
    if (!reduced) { cv.classList.remove('flip'); void cv.offsetWidth; cv.classList.add('flip'); }
  }

  function tally(el, target) {
    if (reduced || target === 0) { el.textContent = '+' + target; return; }
    const start = performance.now(), ms = 450 + target * 6;
    const step = (now) => {
      const k = Math.min(1, (now - start) / ms);
      const v = Math.round(target * k);
      el.textContent = '+' + v;
      if (v % 7 === 0) sfx.tick();
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function next() {
    if (state.screen !== 'result' || state.drilling) return;
    if (state.turn < TURNS - 1) { state.turn++; ask(false); } else finish(true);
  }

  // ---------- end ----------
  function finish(fresh) {
    state.turn = TURNS;
    show('end'); setTrack(); setHud();
    art.jump(E.posFor(state.total));
    if (fresh) sfx.fanfare();
    const depth = E.depthFor(state.total);
    const where = state.total >= E.CHINA_PTS ? 'CHINA!' : E.zoneFor(state.total).name;
    $('e-total').textContent = m(depth);
    $('e-rank').textContent = `${where} · ${E.rankFor(state.total)}`;
    const best = store.get('bestDepth', 0);
    if (fresh && depth > best) store.set('bestDepth', Math.round(depth));
    $('e-best').textContent = `${state.total} pts · ` + (depth > best ? 'New record!' : `Record: ${m(best)}`);
    const log = $('e-log');
    log.innerHTML = '';
    state.results.forEach((r) => {
      const li = document.createElement('li');
      li.className = 't-' + r.tier;
      li.innerHTML = '<span class="dot"></span><span class="z"></span><span class="a"></span><b></b>';
      li.children[1].textContent = shortZone(r.zone);
      li.children[2].textContent = r.status === 'ok' ? r.name : r.status === 'wrong' ? `${r.name} ✗` : r.status === 'timeout' ? 'out of fuel' : '—';
      li.children[3].textContent = r.points;
      li.title = r.text;
      log.appendChild(li);
    });
    $('e-msg').textContent = '';
    focus($('again'));
  }

  function shareText() {
    const icons = state.results.map((r) => EMOJI[r.status === 'timeout' ? 'timeout' : r.tier] || '👢').join('');
    const where = state.total >= E.CHINA_PTS ? 'all the way to China' : `${m(E.depthFor(state.total))} down, into ${E.zoneFor(state.total).name}`;
    const lines = state.results.map((r) => `${r.zone}: ${r.status === 'ok' ? r.name : '—'} (+${r.points})`);
    return `DRILLION ⛏️ I dug ${where} with ${state.total} pts\n${icons}\n${lines.join('\n')}`;
  }
  function copy() {
    const text = shareText();
    const msg = $('e-msg');
    const fallback = () => {
      msg.textContent = 'Copy the text below:';
      let ta = $('share-text');
      if (!ta) {
        ta = document.createElement('textarea');
        ta.id = 'share-text'; ta.readOnly = true; ta.rows = 9; ta.style.width = '100%'; ta.style.font = 'inherit';
        ta.setAttribute('aria-label', 'Dive results to copy');
        $('screen-end').appendChild(ta);
      }
      ta.value = text; focus(ta); ta.select();
    };
    try {
      navigator.clipboard.writeText(text).then(() => { msg.textContent = 'Copied!'; }, fallback);
    } catch (e) { fallback(); }
  }

  // ---------- boot ----------
  function bind() {
    $('start').addEventListener('click', startDive);
    $('again').addEventListener('click', () => { const ta = $('share-text'); if (ta) ta.remove(); startDive(); });
    $('form').addEventListener('submit', submit);
    $('skip').addEventListener('click', skip);
    $('next').addEventListener('click', next);
    $('copy').addEventListener('click', copy);
    const snd = $('sound');
    const setSnd = (on) => { sfx.enabled = on; snd.setAttribute('aria-pressed', String(on)); snd.textContent = on ? 'SOUND ON' : 'SOUND OFF'; };
    setSnd(store.get('sound', true));
    snd.addEventListener('click', () => { const on = !sfx.enabled; store.set('sound', on); setSnd(on); if (on) sfx.blip(); });
  }

  function resume(data) {
    if (!data || !data.prompts || !data.prompts.length || !data.screen || data.screen === 'title') return false;
    const prompts = data.prompts.map((x) => E.rebuildOne(x.z, x.key));
    if (!prompts.every(Boolean)) return false;
    state.prompts = prompts; state.results = data.results || []; state.total = data.total || 0;
    state.used = new Set(data.used || []); state.turn = data.turn || 0;
    if (state.results.length >= TURNS || state.turn >= TURNS) { finish(false); return true; }
    art.jump(E.posFor(state.total));
    if (state.results[state.turn]) showResult(state.turn, false); else ask(false);
    return true;
  }

  function start(data) {
    renderTitle();
    bind();
    art.init($('scene'), onFrame);
    try { if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(snapshot); } catch (e) { /* not in a viewer */ }
    if (resume(data)) return;
    show('title'); setTrack(); setHud();
    art.jump(-1);
  }

  const hot = window.claude && window.claude.hot;
  if (hot && typeof hot.ready === 'function') hot.ready(start);
  else start((hot && hot.data) || {});
})();
