// STAGE - "Barry Marshall and the ulcer bacterium" (1984): who / what is where per frame. Identity timeline: frame f = voice time f / 30.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {O, OFFICE, LAB, AWARD, type LondonFx} from '../../engine/kits/london/london';
import {sceneOf} from './scenes';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: LondonFx};
const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const add = (o: V3, p: V3): V3 => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
const DOCS: PersonP['who'][] = ['magee', 'preacher', 'goldman'];

export function stage(f: number): Stage {
  const P: PersonP[] = [], sc = sceneOf(f);
  const fx: LondonFx = {scene: sc, cards: []};
  const card = (t: string, at: number, x: number, y: number, z: number, wd: number, h: number) => { if (f >= at) fx.cards!.push({t, k: k01(f, at, at + 10), x, y, z, w: wd, h}); };
  switch (sc) {
    case 'street': {
      fx.noSign = true; fx.board = 'HOSPITAL'; fx.tag = f >= F(R.west) ? 'WESTERN AUSTRALIA' : 'JULY 1984';
      P.push({who: 'youngman', p: [O.street + 1.0, 0, 1.8], ...seq(f, [[0, 'idle', 'neutral'], [F(R.west), 'present', 'neutral']]), gaze: 'cam'});
      P.push({who: 'woman', p: [O.street - 1.6, 0, 2.0], ...seq(f, [[0, 'idle', 'neutral'], [F(R.west), 'talk', 'neutral']]), gaze: 'cam'});
      break;
    }
    case 'office': {
      const doubt = f >= F(R.nobody);
      OFFICE.docs.forEach((p, i) => P.push({who: DOCS[i], p: add([O.office, 0, 0], p), ...seq(f, [[0, 'idle', 'neutral'], [F(R.docs), 'present', 'smug'], [F(R.nobody) - 2, 'shrug', 'smug'], [F(R.nobody) + 14 + i * 5, 'point', 'smug']]), gaze: 'cam'}));
      P.push({who: 'youngman', p: add([O.office, 0, 0], OFFICE.hero), ...seq(f, [[0, 'idle', 'worried'], [F(R.nobody), 'slump', 'worried']]), gaze: 'cam'});
      card('STRESS', w('stress', 'stress'), -1.9, 3.0, -4.2, 2.2, 0.85); card('SPICY FOOD', w('stress', 'spicy'), 1.9, 3.0, -4.2, 2.6, 0.85);
      void doubt;
      break;
    }
    case 'lab': {
      const d0 = w('drank', 'drank') - 6;
      fx.dish = f >= d0 + 38 ? -1 : f >= F(R.drank) ? k01(f, d0, d0 + 24) : 0;
      P.push({who: 'youngman', p: add([O.lab, 0, 0], LAB.hero), ...seq(f, [[0, 'idle', 'neutral'], [F(R.marshall), 'think', 'neutral'], [w('marshall', 'bacterium'), 'point', 'surprised'], [F(R.drank), 'present', 'neutral'], [d0 + 20, 'slump', 'tired'], [F(R.ill), 'tired', 'tired'], [F(R.scope), 'point', 'worried'], [F(R.proof), 'present', 'happy'], [w('proof', 'test'), 'cheer', 'happy']]), gaze: 'cam'});
      if (f < F(R.drank)) card('@bug', w('marshall', 'bacterium'), -0.4, 2.7, -3.0, 2.4, 0.9);
      if (f >= F(R.patient) && f < F(R.ill)) card('FROM A|PATIENT', F(R.patient), 0.9, 2.3, -1.4, 1.6, 0.8);
      if (f >= F(R.scope) && f < F(R.nobel)) card('@scope', w('scope', 'scope'), LAB.screen[0], LAB.screen[1], LAB.screen[2] + 0.07, 1.4, 1.05);
      if (f >= F(R.proof)) card('TEST IT ON|YOURSELF', w('proof', 'test'), -1.6, 2.5, -1.5, 2.1, 1.0);
      break;
    }
    case 'award': {
      fx.dish = k01(f, w('nobel', 'Nobel') + 2, w('nobel', 'Nobel') + 12);
      card('NOBEL PRIZE|MEDICINE 2005', w('nobel', 'Nobel'), 0, 3.6, -3.6, 4.2, 1.7);
      P.push({who: 'youngman', p: add([O.award, 0, 0], AWARD.a), ...seq(f, [[0, 'idle', 'happy'], [w('nobel', 'shared'), 'cheer', 'happy']]), gaze: 'cam'});
      P.push({who: 'goldman', p: add([O.award, 0, 0], AWARD.b), ...seq(f, [[0, 'idle', 'happy'], [w('nobel', 'shared'), 'cheer', 'happy']]), gaze: 'cam'});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, fx};
}
