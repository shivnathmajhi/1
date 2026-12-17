// STAGE - "The Great Smog of London" (1952): who / what is where per frame. Identity timeline: frame f = voice time f / 30.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {O, HEARTH, type LondonFx} from '../../engine/kits/london/london';
import {sceneOf} from './scenes';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: LondonFx};
const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
const add = (o: V3, p: V3): V3 => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
const FOLK: [PersonP['who'], number, number][] = [['woman', 0.6, 1.9], ['man', 2.4, 1.3], ['kid', 4.6, 1.9], ['grandma', -3.6, 1.9]];

export function stage(f: number): Stage {
  const P: PersonP[] = [], sc = sceneOf(f);
  const fx: LondonFx = {scene: sc};
  switch (sc) {
    case 'street': {
      fx.noSign = true; fx.smoke = f < F(R.clear) ? 1 : Math.max(0, 1 - k01(f, F(R.clear), F(R.clear) + 40));
      fx.wind = f < w('wind', 'stopped') ? 1 : 1 - ease(k01(f, w('wind', 'stopped'), w('wind', 'stopped') + 14));
      const fogUp = k01(f, w('trap', 'smoke'), w('fog', 'settled') + 40);
      fx.fog = f >= F(R.clear) ? 1 - ease(k01(f, F(R.clear) + 2, F(R.clear) + 26)) : fogUp;
      fx.dome = f >= F(R.clear) ? 'blue' : f >= w('fog', 'thick') ? 'smog' : 'overcast';
      if (f >= F(R.five) && f < F(R.toll)) fx.day = Math.min(5, 1 + Math.floor(5 * k01(f, F(R.five) + 10, F(R.five) + 62)));
      if (f >= w('toll', '4000') && f < F(R.law)) fx.num = f >= w('later', '12000') ? 12000 : 4000;
      FOLK.forEach(([who, x0, z0], i) => {
        P.push({who, p: add([O.street, 0, 0], [x0, 0, z0]), ...seq(f, [[0, i % 2 ? 'idle' : 'talk', 'neutral'], [F(R.fog), 'idle', 'worried'], [F(R.five) - 2, 'slump', 'worried'], [F(R.toll), 'slump', 'tired'], [F(R.clear) + 8 + i * 3, 'cheer', 'happy']]),
          gaze: who === 'man' && f >= F(R.feet) && f < F(R.five) ? add([O.street, 0, 0], [x0, 0.25, z0 + 0.4]) : 'cam'});
      });
      break;
    }
    case 'hearth': {
      fx.fire = 1;
      P.push({who: 'woman', p: add([O.hearth, 0, 0], HEARTH.woman), ...seq(f, [[0, 'idle', 'neutral'], [w('coal', 'burning') - 4, 'point', 'happy'], [w('coal', 'ever') - 2, 'present', 'happy']]), gaze: add([O.hearth, 0, 0], [0, 0.9, -3.4])});
      P.push({who: 'man', p: add([O.hearth, 0, 0], [1.4, 0, -0.2]), ...seq(f, [[0, 'idle', 'tired'], [w('coal', 'cold'), 'shrug', 'tired']]), gaze: add([O.hearth, 0, 0], [0, 0.9, -3.4])});
      break;
    }
    case 'parl': {
      fx.act = k01(f, w('law', 'Clean'), w('law', 'Clean') + 10);
      P.push({who: 'man', p: add([O.parl, 0, 0], [1.4, 0, 2.6]), ...seq(f, [[0, 'idle', 'neutral'], [w('law', 'passed'), 'cheer', 'happy']]), gaze: 'cam'});
      P.push({who: 'woman', p: add([O.parl, 0, 0], [-1.4, 0, 2.4]), ...seq(f, [[0, 'idle', 'neutral'], [w('law', 'passed'), 'cheer', 'happy']]), gaze: 'cam'});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, fx};
}
