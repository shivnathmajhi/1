// CAMERA - "The Great Smog of London": one continuous take per location, push-ins on the words, hard cuts on scene changes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {O, HEARTH, PARL} from '../../engine/kits/london/london';
export const PROPS: Props = {
  smogstreet: [[O.street + 1.0, 1.4, 1.2], [3.4, 1.4, 1.5]], chims: [[O.street + 0.5, 10.5, -7.6], [6.0, 1.8, 0.8]], flag: [[O.street + 5.2, 3.0, -3.4], [1.1, 0.8, 0.2]],
  num: [[O.street + 0.5, 3.4, 2.4], [1.4, 0.7, 0.1]], dayc: [[O.street + 0.5, 3.4, 2.4], [1.0, 0.7, 0.1]],
  fire: [[O.hearth, 0.9, -3.5], [1.6, 1.0, 0.4]], parlfront: [[O.parl + 1, 3.6, -7], [5.0, 3.8, 1.0]], doc: [[O.parl + PARL.doc[0], PARL.doc[1], PARL.doc[2]], [1.3, 0.85, 0.1]],
};
const t = T;
export const TAKES: Take[] = [
  {name: 'date', why: 'December 1952: chimney smoke over a cold London street', keys: [
    K(R.date, 'prop:chims', 'MS', -8, 6, 40, {push: 1.03})]},
  {name: 'coal', why: 'cut: a coal fire in a living room', keys: [
    K(R.coal, 'prop:fire', 'MS', -10, 5, 40, {push: 1.04}),
    K(t('coal', 'burning'), ['woman', 'prop:fire'], 'MS', 8, 5, 38, {move: 'arc', lead: 0.2, dur: 0.9})]},
  {name: 'wind', why: 'cut: the flag goes limp, the smoke lid forms, the fog thickens, the man looks down, the days pass, the numbers appear', keys: [
    K(R.wind, 'prop:flag', 'MS', -8, 4, 38, {push: 1.04}),
    K(R.trap, 'prop:chims', 'WS', 6, 6, 42, {move: 'pullpush', bump: 0.1, lead: 0.2, dur: 0.9}),
    K(R.fog, 'prop:smogstreet', 'MS', -12, 5, 40, {move: 'dolly', lead: 0.2, dur: 1.0, push: 1.03}),
    K(R.feet, 'man', 'MCU', -6, 3, 34, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.05}),
    K(R.five, 'prop:dayc', 'MS', 0, 4, 38, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.04}),
    K(R.toll, 'prop:num', 'MS', -6, 4, 38, {push: 1.04}),
    K(R.later, 'prop:num', 'MCU', 0, 4, 34, {move: 'dolly', lead: 0.12, dur: 0.6, push: 1.05})]},
  {name: 'law', why: 'cut: Parliament - the Clean Air Act appears', keys: [
    K(R.law, 'prop:parlfront', 'WS', -10, 8, 44, {push: 1.03}),
    K(t('law', 'Clean'), 'prop:doc', 'MS', 0, 4, 36, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05})]},
  {name: 'clear', why: 'cut: back on the street, the fog lifts', keys: [
    K(R.clear, ['woman', 'man', 'kid'], 'MS', -10, 4, 40, {push: 1.04})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
