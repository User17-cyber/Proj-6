# Rose & Ruin: handoff

## 1. The goal

Rose & Ruin is a photoreal, large-scale knight battle game in the browser, set at the castles of the Wars of the Roses (1455–1487). It is built on three.js, with a shared TypeScript simulation that runs on both the client and a multiplayer server. It ships three ways:

- **Online page (Claude artifact):** https://claude.ai/artifact/HtzhnM8UtTPk6kiuUz3QVV
- **Single-file download:** `dist/RoseAndRuin.html` (about 15.7 MB), which plays offline.
- **Mac download repo:** Proj-17, a copy of the game kept for Mac users.

Each new feature has to keep three things in balance: big battles stay smooth (up to 100 knights a side), the bots stay believable, and the classes stay balanced. Players earn **renown** in battle and spend it on seven "renowned orders".

Standing rules for whoever picks this up:

- Develop Proj-6 on the branch `claude/festive-hamilton-d4cnys`. Do not open a pull request unless asked.
- Proj-17 (`main`) mirrors the game for Mac. After every change, sync it:
  1. Copy `rose-and-ruin/src` across.
  2. Copy `RoseAndRuin.html` across.
  3. Update the README's "Renowned orders" section.
  4. Push `main`.
- Never recreate a specific existing game. Everything stays original.

## 2. The current state

Everything requested so far is built, tested, committed and pushed. The online artifact (version 53) runs this build. The two most recent updates were:

- **Graphics upgrade:** cloud shadows on direct sunlight, a Mie glow around the sun, rim light on knights, a hue-selective turf grade, large-scale grass variation, sparks off plate and dust when heavy knights fall. Armour shells with top-down profiles now face outward.
- **UI, bots and physics:**
  - Simpler title (one primary "Take the Field") and a two-column battle setup with rarer rules under "More rules".
  - Spectator knight cycling (←/→, Q/E) is removed; the Follow camera picks a knight in the thick of the fighting by itself.
  - Bots ease onto new headings, march at their own pace and sway, step off at staggered moments and hold a sprint decision briefly. All of it is seeded, so the sim stays deterministic.
  - Mass-based inertia, vector steering, mass-scaled knockback, softer crowd separation that cancels closing speed, attacker recoil on blocks and parries, and knockdowns that carry the blow.
  - Duel rates on `tools/duels.ts`, old → new: Champion 66% → 63%, Goliath 36% → 34%, Champion vs Goliath 38–20 → 38–26. A 100 v 100 sim tick averages 1.00 ms (was 1.06).

Before that:

1. **Lengthen the Champion's axe so he beats the Goliath.** Done.
   - Great axe reach: `hitStart` 1.0 → 1.18, `hitEnd` 1.52 → 1.7. The model's haft is 0.18 m longer to match.
   - Champion vs Goliath is now **38–20 in rounds** (it was 22–36).
2. **Keep the Goliath at about 50% in single combat.** Done.
   - The longer axe pushed the Goliath down to 47%, so his broadsword swings slightly quicker (`time` 1.65 → 1.62).
   - He is back to **50% overall**.

Current bot duel results (`npx tsx tools/duels.ts <class>`, rounds won–lost):

| Matchup | Result |
| --- | --- |
| Goliath overall | **50%** |
| Goliath vs Champion | 20–38 |
| Goliath vs Warlord | 39–20 |
| Goliath vs Colossus | 0–40 |
| Goliath vs Vanguard | 12–40 |
| Goliath vs Bachelor | 18–40 |
| Champion overall | **78%** |
| Champion vs Goliath | 38–20 |
| Champion vs Warlord | 40–6 |
| Champion vs Colossus | 13–40 |
| Champion vs Longbowman | 26–35 |

Checks:

- `npm test` passes: simulation, net and prediction suites.
- `npx tsc --noEmit -p .` is clean.
- `npm run build:standalone` succeeds.

What is in the game now:

- **25 classes.** 18 are base orders; 7 are renowned orders unlocked by renown, in this order: Yeoman, Marshal, Knight of the Garter, **Goliath (7,000)**, Champion (8,000), Warlord, Colossus.
- **20 castles** (including Hohenzollern, rebuilt as a white Alpine palace) and several walled duel arenas.
- **Modes:**
  - Battle (conquest with tickets)
  - Last stand
  - Single combat: rounds against a bot, with a countdown and a knight menu between rounds
- **Multiplayer:** a Node server with client-side prediction. `PROTOCOL_VERSION` is **6**.
- **Progress:** renown and unlocks are saved in the browser. A `.rrsave` file or save code moves them between copies of the game.

## 3. Active files

All paths are under `Proj-6/rose-and-ruin/`.

| Area | File | What lives there |
| --- | --- | --- |
| Classes | `src/shared/data/classes.ts` | Every class's stats, `CLASS_IDS` order (it fixes the network class index), `UNLOCK_ORDER` |
| Weapons | `src/shared/data/weapons.ts` | Base weapons and `derive()` variants. Reach is set by `hitStart`/`hitEnd`; speed by `time`; damage by `dmg` |
| Simulation | `src/shared/sim/match.ts`, `combat.ts`, `knight.ts`, `abilities.ts`, `arena.ts` | The 60 Hz authoritative simulation |
| Bots | `src/shared/sim/ai.ts` | `BotBrain`, `pickTarget` (two-pass with pruning), path budget. `reachOf` = (`hitEnd` + 0.55) × height |
| Maps | `src/shared/world/mapgen.ts`, `src/shared/world/maps/*.ts` | `MapBuilder`; `tighten()` shrinks castle fields and adds forward musters |
| Network | `src/shared/net/protocol.ts` | Bump `PROTOCOL_VERSION` whenever the class or weapon order changes |
| Rendering | `src/client/game/gameView.ts` | Frame loop: frustum, LOD and shadow budgets, animation skipping, corpse culling |
| Rendering | `src/client/knights/knightRenderer.ts` | Instanced, batched knights (LOD 0/1/2 plus shadow bucket) |
| Rendering | `src/client/knights/kits.ts`, `armorGeo.ts` | Armour and weapon geometry per class. `greatAxe(ext)` takes a haft extension |
| Rendering | `src/client/knights/animator.ts` | Procedural gait (heavy "giant" gait for tall classes), attacks, falls |
| Rendering | `src/client/render/structures.ts`, `world.ts`, `alps.ts`, `src/client/fx/fieldEdge.ts` | Castles, palace style, Alps and cloud sea, field-edge ropes |
| UI | `src/client/ui/icons.ts`, `preview.ts` | Class icons and armoury previews |
| Tests | `src/tests/sim.test.ts` (plus the net and predict tests) | Run with `npm test` |
| Balance tool | `tools/duels.ts` | Bot single-combat harness (new in this handoff) |
| Docs | `README.md` | Player-facing guide; duel percentages live in the "Renowned orders" section |
| Build | `scripts/build-standalone.mjs` | Produces the single-file `dist/RoseAndRuin.html` |

How the online page is put together: it publishes `dist/client` as a multi-file artifact.

- The page is the `<body>` of `dist/client/index.html`.
- `assets/` holds the hashed JS and CSS, fonts, `previews/` and `sky/`.
- When the JS hash changes, publish the new `assets/index-<hash>.js` and set the old path to `null`.

## 4. Changes made

The most recent first. `git log` holds the full history (72+ commits).

- **This handoff:**
  - Great axe: `hitStart` 1.18 and `hitEnd` 1.7, with a new line in its description. `greatAxe(ext)` in `armorGeo.ts`; the Champion's kit uses `greatAxe(0.18)` under new geometry keys (`gaxWoodL`, `gaxSteelL`), so the Gallowglass's sparth keeps the short haft.
  - Giant's broadsword `time` 1.62.
  - README duel rates updated.
  - Added `tools/duels.ts` and this file.
- **Champion strengthened:** health 205, stamina 130, speed 4.75 and sprint 7.0, mass 1.6, armour [0.55, 0.26, 0.64], attack speed 1.1. Great axe `time` 0.96, `dmg` 1.3.
- **Goliath's damage cut:** below the Champion's and the Warlord's per blow (58 side, 85 overhead).
- **The Goliath, a new renowned order.** A lesser giant with a giant's broadsword:
  - Health 200, stamina 200, speed 3.1.
  - Size 1.28 / 1.3 (height / girth).
  - Earthshaker and Whirlwind abilities.
  - Unlocks at 7,000 renown.
  - `PROTOCOL_VERSION` went to 6, because the class indices shifted.
- **Heavier giant gait:** longer strides, wider stance, bob, sway and stoop for tall classes, scaled by height (`heft`).
- **Hohenzollern rebuilt:** a white limestone palace on a ridge, a red gatehouse, spired towers, snowy Alps, a cloud sea, rain and fog.
  - New map features: tower `spire`, building style `'palace'`, stone `'limestone'`, atmosphere `alps` and `cloudSea`.
- **Big-battle performance:**
  - Frustum culling and per-frame LOD and shadow budgets, tighter in crowds of more than 70 knights.
  - Distant and off-screen knights animate less often; off-screen knights draw only their shadow.
  - Corpses are culled and capped.
  - Cheaper bot targeting.
  - Result: triangles at 100 v 100 went from 1.82 M to 0.93 M.
- **Tighter castle battlefields:** the field is shrunk to the castle plus 48 m, with forward mustering points near the objectives and a staked rope line marking the edge.
- **Earlier work** (see `git log`): every class and ability animation, single combat with rounds and arenas, rendered map previews, save codes, gore and slow-motion kills, smarter tiered bots, 20 castles, renown and unlocks, and the Proj-17 Mac copy.

## 5. Failed attempts

- **A "hold the measure" dead zone in bot circling** (no radial movement within 0.18 m of ideal range) wrecked balance: Champion vs Goliath fell to 13–40, because the Champion drifted into Goliath's reach. Removed; steering smoothing handles the jitter instead.
- **Cloud shadow winding:** an edit meant for `shell()` also matched the heater and pavise shields; reverted those two lines.

- **Balancing the Goliath with damage alone did not work.** Cutting his damage a long way only brought him from 89% to 38%, and he still beat the Champion. His reach (about 2.7 m effective against about 1.7 m) decided the fight, not his damage.
- **Great-axe reach has a cliff.** At `hitEnd` 1.66 the Champion still loses to the Goliath (28–32). At 1.72 he crushes everyone (91% overall, 40–4 against the Goliath). Values around 1.8–2.0 are also too strong. **1.7 is the sweet spot** (38–20).
- **Goliath health 210** gave only 47%. Swing `time` moves his rate more cleanly than health does.
- **Field tightening:**
  - At first some sides got no forward muster; fixed by widening the search.
  - The castle duel spot fell outside the new bounds; the duel test moved to the Smithfield arena.
- **Hohenzollern scenery:**
  - The Alps were first snowless, then needle-like spikes, then too tall, before reaching the current smoother, lower form.
  - Pine-only forests looked like bare poles at a distance; reverted to a mixed forest.
- **Goliath model:** a missing `A.greatBascinet` helper (used `bascinet()` instead), and an `offhand: -0.2` override that made a test fail (removed).
- **Tooling:**
  - The Artifact tool refuses source files outside the working directory or scratchpad; copy them in first.
  - `rsync` isn't installed; use `cp -a`.
  - Locked classes ignore the `?class=` URL parameter; spectate with bot classes forced instead.
  - Scratchpad scripts are lost when the container is replaced. That is why `tools/duels.ts` is now in the repo.
- **Measuring frame rate:** the headless browser's software renderer gives unreliable fps. Judge performance by triangle and draw counts, or by headless sim timing (about 2.5 ms per tick at 100 v 100 on Bodiam).

## 6. Specific next steps

1. **Rebalance check after any stat change.** Run, from `rose-and-ruin/`:
   ```
   npx tsx tools/duels.ts goliath manatarms,vanguard,halberdier,banneret,longbowman,errant,pavisier,bachelor,cutthroat,champion,warlord,colossus
   npx tsx tools/duels.ts champion manatarms,vanguard,halberdier,banneret,longbowman,errant,pavisier,bachelor,cutthroat,goliath,warlord,colossus
   ```
   Targets:
   - The Goliath at about 50%.
   - The Champion beats the Goliath.
   - The Goliath's per-blow damage stays below the Champion's and the Warlord's.

   Then update the percentages in the README.
2. **Optional balance work:**
   - The Champion now beats the Warlord 40–6. The Warlord's overall rate (last measured at 77%) should be re-measured and may need a small buff.
   - The Champion still loses to the Longbowman (26–35) and the Colossus (13–40). That is intended, but worth keeping an eye on.
3. **Release routine for every change:**
   1. Run `npm test` and `npx tsc --noEmit -p .`.
   2. Commit and push to `claude/festive-hamilton-d4cnys`, retrying up to 4 times with 2/4/8/16 s backoff.
   3. Run `npm run build:standalone`.
   4. Republish the artifact (see §3 for how the page is put together).
   5. Sync Proj-17 and push `main`.
   6. Send `dist/RoseAndRuin.html` to the user.
4. **If you add a class or weapon:**
   - Append it carefully to `CLASS_IDS` and `UNLOCK_ORDER`.
   - Bump `PROTOCOL_VERSION`.
   - Add its kit in `kits.ts`, its icon in `icons.ts`, a preview seed in `preview.ts`, and `BODY_SURF` in `knightRenderer.ts`.
   - Run `tools/duels.ts`.
   - Add a README row.
5. **Performance ideas not yet built:**
   - GPU skinning that skips CPU bone updates for LOD 2.
   - Impostor billboards for knights more than 100 m away.
   - Spreading bot thinking across ticks by id.
   - Merging corpses into static batches.
6. **Visual check still worth doing:** open the armoury preview of the Champion and confirm the longer haft looks right in hand and in the overhead swing. The geometry only extends the haft below the head, so the grip position is unchanged.
