// Bot single-combat balance check. Usage (from rose-and-ruin/): npx tsx tools/duels.ts <class> [foe,foe,...]
// Each foe: 4 seeds x both sides, first to 5 rounds, bots at difficulty 2 ("Champion"), on the Smithfield arena. Prints rounds won-lost.
import { buildMap } from '../src/shared/world/maps/index';
import { Match } from '../src/shared/sim/match';
import { DEFAULT_SETTINGS } from '../src/shared/types';
import type { ClassId } from '../src/shared/data/classes';
import { BotBrain } from '../src/shared/sim/ai';
const a = process.argv[2] as ClassId;
const foes = (process.argv[3] ?? 'champion,warlord,goliath,colossus,vanguard,bachelor').split(',') as ClassId[];
const map = buildMap('smithfield');
let W = 0, L = 0;
for (const b of foes) {
  let w = 0, l = 0;
  for (const seed of [3, 7, 11, 19]) for (const side of [0, 1]) {
    const m = new Match({ ...DEFAULT_SETTINGS, mapId: 'smithfield', mode: 'duel', rounds: 5, difficulty: 2, seed }, map);
    const want = (t: number) => (t === side ? a : b);
    (m as any).pickBotClass = (t: number) => want(t);
    for (const k of m.knights) { k.setClass(want(k.team)); k.nextCls = want(k.team); m.brains.set(k.id, new BotBrain(k, 2, seed * 0.37 % 1)); }
    for (let i = 0; i < 60 * 900 && m.phase !== 'ended'; i++) { m.step(); m.events.length = 0; }
    w += m.teams[side].tickets; l += m.teams[1 - side].tickets;
  }
  W += w; L += l;
  console.log(`${a} vs ${b.padEnd(10)} ${w}-${l}`);
}
console.log(`${a} overall ${(100 * W / (W + L)).toFixed(0)}%`);
