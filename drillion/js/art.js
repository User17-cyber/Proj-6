/* DRILLION pixel art: a 200x120 cross-section of the Earth that scrolls as the drill goes down.
   World rows: the surface is above row 0, layer i fills rows i*120 .. i*120+119:
   0 topsoil, 1 crust, 2 upper mantle, 3 lower mantle, 4 outer core, 5 inner core, 6 the far side.
   Position is in layer units (0 = surface, 7 = breaking out on the far side, in China). */
(function () {
  'use strict';
  const W = 200, H = 120, SURFACE = -24;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- sprites ----------
  const PAL = {
    k: '#141428', G: '#b8b8c8', g: '#606078', Y: '#f8d878', y: '#d08020', W: '#ffffff', B: '#3cbcfc', b: '#0058f8', R: '#e83020',
    w: '#8c4c1c', V: '#b86c2c', C: '#f8b800', r: '#c83820', P: '#9c5cd8', p: '#d8b8f8', D: '#e8f8ff', d: '#7ce0f8',
  };
  const S = {
    body: [
      '....kyyyyyyk....', '..kkkYYYYYYkkk..', '.kyykYWYYYYkyyk.', '.kyykWYYYYYkyyk.', '..kkkYYYYYYkkk..',
      '...kYYkkkkYYk...', '...kYkBBBWkYk...', '...kYkBBBBkYk...', '...kYkbBBBkYk...', '...kYYkkkkYYk...',
      '...kYYYYYYyYk...', '...kRYRYRYRyk...', '...kYYYYYYyYk...', '...kyyyyyyyyk...', '....kkkkkkkk....',
    ],
    top: ['......kkkk......', '.....kGGGGk.....', '....kkkkkkkk....'],
    drillA: ['....kGGGGggk....', '.....kGGggk.....', '.....kggGGk.....', '......kGgk......', '......kgGk......', '.......kk.......'],
    drillB: ['....kggGGGGk....', '.....kggGGk.....', '.....kGGggk.....', '......kgGk......', '......kGgk......', '.......kk.......'],
    ammonite: ['..kkkk..', '.kVwwVk.', 'kVwkkwVk', 'kwkVVkwk', 'kwkVkwwk', 'kVwkwVk.', '.kVwwk..', '..kk....'],
    geode: ['...pp...', '..pPPp..', '.pPPpPp.', 'pPpPPpPp', '.PpPPpP.', '..wwww..'],
    diamond: ['..D..', '.DdD.', 'DdWdD', '.DdD.', '..D..'],
    pagoda: [
      '......rr......', '.....rrrr.....', '..rrrrrrrrrr..', 'rrrrrrrrrrrrrr', '...VVVVVVVV...', '...VwVVVVwV...',
      '.rrrrrrrrrrrr.', 'rrrrrrrrrrrrrr', '..VVVVVVVVVV..', '..VwVVwwVVwV..', '..VVVVwwVVVV..', '.wwwwwwwwwwww.',
    ],
  };
  const ICONS = {
    junk: ['............', '....kkkk....', '...kgggk....', '..kgGggk....', '..kggggkk...', '.kgggGgggk..', '.kgggggggk..', 'kggGgggGggk.', 'kgggggggggk.', '.kkkkkkkkk..', '............', '............'],
    common: ['............', '....xxxx....', '..xxXXXXxx..', '.xXXXXXXXXx.', '.xXXWXXXXXx.', 'xXXXXXXXXXXx', 'xXXXXXXxXXXx', '.xXXXXXXXXx.', '..xxXXXXxx..', '....xxxx....', '............', '............'],
    uncommon: ['............', '.....XX.....', '....XWXx....', '...XWXXXx...', '..XWXXXXXx..', '..XXXXXXXx..', '..XXXXXXXx..', '..XXXXXXxx..', '...XXXXxx...', '....Xxxx....', '............', '............'],
    rare: ['............', '...XXXXXX...', '..XWXXXXxX..', '.XWXXXXXXxX.', 'XXXXXXXXXXXX', '.xXXXXXXXXx.', '..xXXXXXXx..', '...xXXXXx...', '....xXXx....', '.....xx.....', '............', '............'],
    epic: ['............', '...XX..XX...', '..XWXX.XWX..', '.XWXXXXXXXX.', 'XXXXXXXXXXXX', '.xXXXXXXXXx.', '..xXXXXXXx..', '...xXXXXx...', '....xXXx....', '.....xx.....', '............', '............'],
    legendary: ['............', '............', 'X....X....X.', 'XX..XXX..XX.', 'XXXXXXXXXXX.', 'XXRXXBXXRXX.', 'XXXXXXXXXXX.', 'xxxxxxxxxxx.', '............', '............', '............', '............'],
  };
  const TIER_COLORS = { common: '#c8c0b0', uncommon: '#58d854', rare: '#3cbcfc', epic: '#c890ff', legendary: '#f8b800', junk: '#8c8c9c' };
  const BURST = [['#c8c0b0'], ['#58d854', '#a8f8a0'], ['#3cbcfc', '#bcecfc'], ['#c890ff', '#f0d8ff', '#3cbcfc'], ['#f8b800', '#fff0a0', '#f86878', '#58d854', '#3cbcfc', '#c890ff']];

  const cache = new Map();
  function sprite(name, rows, pal, flip) {
    const key = name + (flip ? '<' : '>');
    if (cache.has(key)) return cache.get(key);
    const c = document.createElement('canvas');
    c.width = rows[0].length; c.height = rows.length;
    const g2 = c.getContext('2d');
    rows.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch === '.') return;
      g2.fillStyle = (pal && pal[ch]) || PAL[ch] || '#ff00ff';
      g2.fillRect(flip ? c.width - 1 - x : x, y, 1, 1);
    }));
    cache.set(key, c);
    return c;
  }
  const drawV = (name, x, y) => g.drawImage(sprite(name + '^', S[name].slice().reverse()), Math.round(x), Math.round(y)); // upside down
  const draw = (name, x, y, flip) => g.drawImage(sprite(name, S[name], null, flip), Math.round(x), Math.round(y));

  // ---------- materials: what is really down there ----------
  const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const C = {
    humus: [62, 40, 26], clay: [140, 92, 52], gravel: [118, 104, 90], sand: [196, 160, 98], shale: [96, 96, 110],
    lime: [176, 170, 150], granite: [164, 140, 140], basalt: [70, 70, 78], peri: [62, 92, 44], olivine: [124, 176, 66],
    lower: [104, 44, 30], lowerHot: [150, 62, 34], outer: [228, 110, 28], outerHot: [252, 196, 72], inner: [248, 230, 160], innerHot: [255, 252, 230],
  };
  // Colour of one pixel of rock. `r` is the row inside layer `i`; returns [r,g,b].
  function rock(i, r, x, t) {
    const n = hash(x, i * 120 + r), n2 = hash(x >> 2, (i * 120 + r) >> 2);
    switch (i) {
      case 0: // soil horizons: dark topsoil, clay subsoil, broken rock
        if (r < 40) return mix(C.humus, [90, 60, 38], n2 * 0.6);
        if (r < 80) return n > 0.97 ? [90, 80, 70] : mix(C.clay, [160, 110, 64], n2 * 0.5);
        return n2 > 0.55 ? mix(C.gravel, [150, 138, 120], n) : mix([96, 80, 64], C.gravel, n * 0.5);
      case 1: { // sedimentary strata, then granite; the Moho at the bottom
        if (r < 52) {
          const band = ((Math.floor((r + 3 + Math.sin(x / 23) * 3) / 9) % 4) + 4) % 4;
          const base = [C.sand, C.shale, C.lime, [150, 110, 80]][band];
          return mix(base, [220, 210, 190], n * 0.15);
        }
        if (r < 112) return n > 0.92 ? [30, 30, 34] : n > 0.85 ? [232, 226, 222] : mix(C.granite, [190, 150, 150], n2 * 0.5);
        return mix(C.basalt, C.peri, (r - 112) / 8);
      }
      case 2: { // peridotite with olivine; a little partial melt at the top (asthenosphere)
        if (r < 10 && n2 > 0.6) return mix([200, 70, 20], [250, 150, 40], (Math.sin(t / 300 + x / 7) + 1) / 2);
        return n > 0.9 ? C.olivine : mix(C.peri, [80, 110, 56], n2 * 0.6);
      }
      case 3: { // bridgmanite rock, red-hot and slowly churning
        const flow = Math.sin(x / 17 + r / 11 + t / 2500) * 0.5 + 0.5;
        return mix(C.lower, C.lowerHot, flow * 0.6 + n * 0.2);
      }
      case 4: { // liquid iron and nickel, swirling
        const swirl = Math.sin(x / 9 + Math.sin(r / 13 + t / 700) * 2 + t / 900) * Math.cos(r / 8 - t / 1100);
        return mix(C.outer, C.outerHot, Math.max(0, swirl) * 0.8 + n * 0.1);
      }
      case 5: { // solid iron crystal, faceted, glowing brighter toward the centre
        const facet = ((Math.abs(((x + r) % 16) - 8) + Math.abs(((x - r + 160) % 16) - 8)) % 10) / 10;
        const glow = 0.3 + 0.7 * (r / 120) + Math.sin(t / 400) * 0.05;
        return mix([236, 176, 72], C.innerHot, Math.min(1, glow * 0.5 + facet * 0.45 + n * 0.08));
      }
      default: { // the far side: the same layers in reverse, squeezed into one screen
        if (r < 14) return mix(C.inner, C.innerHot, n * 0.3);
        if (r < 38) return mix(C.outer, C.outerHot, Math.max(0, Math.sin(x / 9 + r / 5 + t / 800)) * 0.7);
        if (r < 66) return mix(C.lower, C.lowerHot, n2 * 0.6);
        if (r < 88) return n > 0.9 ? C.olivine : mix(C.peri, [80, 110, 56], n2 * 0.6);
        if (r < 104) return n > 0.9 ? [232, 226, 222] : mix(C.granite, [190, 150, 150], n2 * 0.5);
        if (r < 112) return mix(C.clay, C.sand, n2);
        return mix(C.humus, [90, 60, 38], n2 * 0.6);
      }
    }
  }
  const SKY = (k) => [92 + 60 * k, 188 + 30 * k, 252];
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

  // ---------- state ----------
  let g, img, canvas, onFrame = null;
  let pos = -1, cam = -1, from = -1, to = -1, t0 = 0, dur = 0, doneCb = null;
  let flash = 0, shake = 0;
  const chips = [], gems = [], floaters = [], rings = [], fireworks = [];
  const rnd = (a, b) => a + Math.random() * (b - a);

  // Where the drill's top edge sits in world rows for a position.
  function drillWorldAt(z) {
    if (z < 0) return SURFACE - 25 + (z + 1) * (16 - SURFACE + 25);
    if (z >= 6) return 736 + Math.min(1, z - 6) * 80;
    return z * 120 + 16;
  }
  const camHome = (z) => (z < 0 ? z : Math.min(6, Math.floor(z)));
  function clampCam(c, z) {
    const w = drillWorldAt(z);
    return Math.max(-1, Math.min(6, Math.max((w - 84) / 120, Math.min((w - 12) / 120, c))));
  }

  function drawGround(top, t) {
    const d = img.data;
    for (let y = 0; y < H; y++) {
      const wy = Math.floor(top + y);
      for (let x = 0; x < W; x++) {
        let c;
        if (wy < SURFACE - 3) c = SKY(Math.max(0, Math.min(1, (wy + 120) / 90)));
        else if (wy < SURFACE) c = hash(x, wy) > 0.3 ? [72, 168, 56] : [104, 200, 72]; // grass
        else if (wy < 0) c = mix(C.humus, [90, 60, 38], hash(x >> 2, wy >> 2) * 0.6);
        else c = rock(Math.min(6, Math.floor(wy / 120)), wy % 120, x, t);
        const th = BAYER[((y & 3) << 2) | (x & 3)], i = (y * W + x) * 4;
        d[i] = Math.min(255, Math.floor(c[0] / 16 + th) * 16);
        d[i + 1] = Math.min(255, Math.floor(c[1] / 16 + th) * 16);
        d[i + 2] = Math.min(255, Math.floor(c[2] / 16 + th) * 16);
        d[i + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
  }

  // Things embedded in each layer (drawn over the rock).
  function props(top, t) {
    const at = (layer, r) => layer * 120 + r - top;
    // surface: sun, clouds
    if (top < 0) {
      const sy = -120 - top;
      g.fillStyle = '#f8d878'; g.fillRect(160, sy + 12, 12, 12); g.fillRect(158, sy + 14, 16, 8); g.fillRect(162, sy + 10, 8, 16);
      const cloud = (x, y) => { g.fillStyle = '#ffffff'; g.fillRect(x, y, 22, 5); g.fillRect(x + 4, y - 3, 10, 3); };
      cloud(((t / 120) % 260) - 30, sy + 26); cloud(((t / 170 + 120) % 260) - 30, sy + 40);
      g.fillStyle = '#58a838'; for (let x = 4; x < W; x += 13) g.fillRect(x, SURFACE - top - 5, 1, 3); // tufts
    }
    // topsoil: roots, worms, a lost coin
    g.fillStyle = '#c8a070';
    for (const [x0, len] of [[22, 30], [58, 18], [150, 34], [176, 22]]) for (let r = 0; r < len; r++) g.fillRect(x0 + Math.round(Math.sin(r / 4 + x0) * 2), at(0, r) - 0, 1, 1);
    for (let k = 0; k < 3; k++) {
      const wx = 30 + k * 60 + Math.sin(t / 900 + k) * 8, wy = at(0, 20 + k * 9);
      for (let s = 0; s < 6; s++) { g.fillStyle = s === 5 ? '#f8a8b0' : '#e87888'; g.fillRect(Math.round(wx + s), Math.round(wy + Math.sin(t / 200 + s + k) * 1.5), 1, 1); }
    }
    g.fillStyle = '#f8b800'; g.fillRect(140, at(0, 60), 4, 3); g.fillStyle = '#fff0a0'; g.fillRect(141, at(0, 60), 2, 1);
    // crust: fossil, water-filled sandstone, gold vein, geodes
    draw('ammonite', 40, at(1, 20));
    g.fillStyle = '#58a8f8'; for (let x = 120; x < 190; x += 5) g.fillRect(x + (x % 3), at(1, 31) + (x % 2), 1, 1); // aquifer
    g.fillStyle = '#f8c800';
    for (let s = 0; s < 40; s++) g.fillRect(150 + s, at(1, 70) + Math.round(Math.sin(s / 3) * 3 + s / 4), 1, 1); // gold vein
    if (Math.floor(t / 300) % 4 === 0) { g.fillStyle = '#ffffff'; g.fillRect(170, at(1, 74), 1, 1); }
    draw('geode', 30, at(1, 84)); draw('geode', 60, at(1, 100));
    // upper mantle: diamonds form ~150 km down
    for (const [x, r] of [[34, 48], [150, 56], [170, 44]]) {
      draw('diamond', x, at(2, r));
      if ((Math.floor(t / 250) + x) % 5 === 0) { g.fillStyle = '#ffffff'; g.fillRect(x + 2, at(2, r) - 2, 1, 9); g.fillRect(x - 2, at(2, r) + 2, 9, 1); }
    }
    // core-mantle boundary glow
    g.globalAlpha = 0.35; g.fillStyle = '#f8a040'; g.fillRect(0, at(3, 112), W, 8); g.globalAlpha = 1;
    // the centre of the Earth
    const cy = at(5, 116);
    if (cy > -10 && cy < H + 10) { g.fillStyle = '#e83020'; g.fillRect(20, cy, 6, 1); g.fillRect(174, cy, 6, 1); }
  }

  // ---------- China (the far side, after the flip) ----------
  function china(t) {
    for (let y = 0; y < H; y++) { const c = SKY(y / 90); g.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`; g.fillRect(0, y, W, 1); }
    g.fillStyle = '#f8d878'; g.fillRect(28, 14, 12, 12);
    // hills with the Great Wall along the ridge
    g.fillStyle = '#5c9c48';
    for (let x = 0; x < W; x++) { const hgt = 62 + Math.sin(x / 22) * 10 + Math.sin(x / 9) * 3; g.fillRect(x, hgt, 1, H - hgt); }
    g.fillStyle = '#a89078';
    for (let x = 0; x < W; x++) {
      const hgt = Math.round(60 + Math.sin(x / 22) * 10 + Math.sin(x / 9) * 3);
      g.fillRect(x, hgt - 3, 1, 3);
      if (x % 4 < 2) g.fillRect(x, hgt - 5, 1, 2); // battlements
      if (x % 46 === 10) g.fillRect(x - 3, hgt - 10, 7, 8); // watchtower
    }
    draw('pagoda', 150, 74);
    g.fillStyle = '#4c8c38'; g.fillRect(0, 104, W, 16);
    // the hole the drill came out of
    g.fillStyle = '#3e281a'; g.fillRect(86, 104, 28, 4);
    // fireworks
    if (!reduced && Math.random() < 0.05) {
      const fx = rnd(20, 180), fy = rnd(10, 45), col = ['#f86878', '#f8d878', '#58d854', '#3cbcfc', '#c890ff'][Math.floor(rnd(0, 5))];
      for (let k = 0; k < 18; k++) { const a = (k / 18) * Math.PI * 2; fireworks.push({ x: fx, y: fy, vx: Math.cos(a) * rnd(0.6, 1.1), vy: Math.sin(a) * rnd(0.6, 1.1), life: 40, col }); }
    }
    for (let i = fireworks.length - 1; i >= 0; i--) {
      const f = fireworks[i]; f.x += f.vx; f.y += f.vy; f.vy += 0.02; if (--f.life <= 0) { fireworks.splice(i, 1); continue; }
      g.fillStyle = f.col; g.fillRect(Math.round(f.x), Math.round(f.y), 1, 1);
    }
  }

  // ---------- frame ----------
  let lastMat = [120, 100, 80];
  function frame(now) {
    const t = now, prev = pos;
    if (dur) {
      const k = Math.min(1, (now - t0) / dur);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      pos = from + (to - from) * e;
      if (k >= 1) { dur = 0; pos = to; const cb = doneCb; doneCb = null; if (cb) setTimeout(cb, 0); }
    }
    cam = clampCam(cam + (camHome(pos) - cam) * (reduced ? 1 : 0.06), pos);
    const moving = Math.abs(pos - prev) > 0.0004;
    const sx = shake > 0 && !reduced ? Math.round(rnd(-shake, shake)) : 0;
    shake = Math.max(0, shake - 0.15);

    g.save();
    g.translate(sx, 0);
    const inChina = pos >= 7;
    const top = cam * 120;
    const bob = reduced || moving ? 0 : Math.round(Math.sin(t / 450));
    let dx = 92, dy = Math.round(drillWorldAt(pos) - top) + bob;
    if (inChina) {
      china(t);
      dy = 80; // poking out of the ground, drill up after the flip
    } else {
      drawGround(top, t);
      props(top, t);
      // the shaft the drill has bored, from the surface down to the drill
      const shaftTop = Math.max(0, SURFACE - top), shaftBot = dy + 4;
      if (pos > -0.95 && shaftBot > shaftTop) {
        g.fillStyle = '#16100c'; g.fillRect(dx + 2, shaftTop, 12, shaftBot - shaftTop);
        g.fillStyle = '#3a2a20';
        for (let y = shaftTop - ((top | 0) % 8); y < shaftBot; y += 8) if (y >= shaftTop) { g.fillRect(dx + 2, y, 12, 1); }
        g.fillRect(dx + 1, shaftTop, 1, shaftBot - shaftTop); g.fillRect(dx + 14, shaftTop, 1, shaftBot - shaftTop);
      }
      // heat haze tint by depth
      const heat = Math.max(0, Math.min(1, (pos - 1.5) / 3.5));
      if (heat > 0) { g.globalAlpha = heat * 0.12; g.fillStyle = '#f86020'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    }

    // rock chips flying off the drill bit while digging
    const tipY = dy + 24;
    if (moving && !inChina && Math.random() < 0.8) {
      const id = ((tipY + top) / 4) | 0, col = img.data;
      const pi = (Math.max(0, Math.min(H - 1, tipY)) * W + 100) * 4;
      lastMat = [col[pi], col[pi + 1], col[pi + 2]];
      for (let k = 0; k < 2; k++) chips.push({ x: 100 + rnd(-3, 3), y: tipY, vx: rnd(-1.6, 1.6), vy: rnd(-1.4, -0.2), life: 30 + (id % 5), c: `rgb(${lastMat[0]},${lastMat[1]},${lastMat[2]})` });
    }
    for (let i = chips.length - 1; i >= 0; i--) {
      const p = chips[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.08; if (--p.life <= 0 || p.y > H) { chips.splice(i, 1); continue; }
      g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), 1, 1);
    }

    // the Drillion
    const spin = Math.floor(t / (moving ? 40 : 160)) % 2;
    if (inChina) {
      // flipped: drill pointing up out of the hole
      const base = 80 + bob;
      drawV(spin ? 'drillA' : 'drillB', dx, base);
      drawV('body', dx, base + 6);
      drawV('top', dx, base + 21);
    } else {
      draw('top', dx, dy);
      draw('body', dx, dy + 3);
      draw(spin ? 'drillA' : 'drillB', dx, dy + 18);
    }

    // celebration: gem burst, shock rings, floating score
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]; r.r += 2.2; if (r.r > r.max) { rings.splice(i, 1); continue; }
      g.globalAlpha = 1 - r.r / r.max; g.strokeStyle = r.c; g.lineWidth = 2;
      g.beginPath(); g.arc(r.x, r.y, r.r, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1;
    }
    for (let i = gems.length - 1; i >= 0; i--) {
      const p = gems[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.vx *= 0.99; if (--p.life <= 0) { gems.splice(i, 1); continue; }
      g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
      if (p.s > 1 && p.life % 6 < 3) { g.fillStyle = '#ffffff'; g.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
    }
    for (let i = floaters.length - 1; i >= 0; i--) {
      const f = floaters[i]; f.y -= 0.35; if (--f.life <= 0) { floaters.splice(i, 1); continue; }
      g.font = '8px "Press Start 2P", monospace'; g.textAlign = 'center';
      g.globalAlpha = Math.min(1, f.life / 20);
      g.fillStyle = '#000000'; g.fillText(f.text, f.x + 1, f.y + 1);
      g.fillStyle = f.c; g.fillText(f.text, f.x, f.y);
      g.globalAlpha = 1;
    }
    g.restore();
    if (flash > 0) { g.globalAlpha = flash; g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; flash = Math.max(0, flash - 0.05); }

    if (onFrame) onFrame(pos);
    if (!document.hidden) requestAnimationFrame(frame); else setTimeout(() => requestAnimationFrame(frame), 250);
  }

  function drawIcon(cv, tier) {
    const ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
    const base = TIER_COLORS[tier] || TIER_COLORS.junk;
    const darker = '#' + base.slice(1).match(/../g).map((h) => Math.round(parseInt(h, 16) * 0.62).toString(16).padStart(2, '0')).join('');
    const pal = { X: base, x: darker, W: '#ffffff', k: '#2a2a34', g: '#6c6c7c', G: '#9c9cac', R: '#e83020', B: '#3cbcfc' };
    (ICONS[tier] || ICONS.junk).forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== '.') { ctx.fillStyle = pal[ch]; ctx.fillRect(x + 2, y + 2, 1, 1); } }));
  }

  window.DRILLION.art = {
    init(cv, cb) {
      canvas = cv; g = cv.getContext('2d'); img = g.createImageData(W, H); onFrame = cb;
      requestAnimationFrame(frame);
    },
    moveTo(z, ms, cb) { from = pos; to = z; t0 = performance.now(); dur = reduced ? Math.min(ms, 250) : ms; doneCb = cb || null; if (!dur) { pos = z; if (cb) cb(); } },
    jump(z) { pos = from = to = z; dur = 0; cam = clampCam(camHome(z), z); },
    // A burst of gems from the drill for a good answer: level 1 (common) .. 5 (legendary).
    celebrate(level, points) {
      const x = 100, y = Math.round(drillWorldAt(pos) - cam * 120) + 12;
      const cols = BURST[Math.max(0, Math.min(4, level - 1))];
      const n = reduced ? 6 : 8 + level * 10;
      for (let i = 0; i < n; i++) {
        const a = rnd(0, Math.PI * 2), sp = rnd(0.6, 1.2 + level * 0.35);
        gems.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.8, life: 40 + level * 8, c: cols[i % cols.length], s: Math.random() < 0.5 ? 2 : 1 });
      }
      floaters.push({ x, y: y - 6, text: '+' + points, life: 70, c: cols[0] });
      if (level >= 3) rings.push({ x, y, r: 2, max: 30 + level * 12, c: cols[0] });
      if (level >= 3) shake = level >= 5 ? 4 : level >= 4 ? 3 : 2; // rare or better rattles the view
      if (level >= 4) flash = level >= 5 ? 0.6 : 0.3;
      if (level >= 5) { rings.push({ x, y, r: 2, max: 110, c: '#ffffff' }); floaters.push({ x, y: 22, text: 'LEGENDARY!', life: 90, c: '#f8d878' }); }
    },
    get pos() { return pos; },
    drawIcon,
  };
})();
