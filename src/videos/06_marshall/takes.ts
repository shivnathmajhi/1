// CAMERA - "Barry Marshall and the ulcer bacterium": one take per location, push-ins on the words, hard cuts on scene changes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {O, LAB, OFFICE} from '../../engine/kits/london/london';
export const PROPS: Props = {
  docsrow: [[O.office, 1.6, -2.2], [3.6, 1.2, 0.7]], stresscard: [[O.office - 1.9, 3.0, -4.2], [1.2, 0.5, 0.1]], spicycard: [[O.office + 1.9, 3.0, -4.2], [1.4, 0.5, 0.1]],
  bugcard: [[O.lab - 0.4, 2.7, -3.0], [1.3, 0.5, 0.1]], screen: [[O.lab + LAB.screen[0], LAB.screen[1], LAB.screen[2]], [0.8, 0.6, 0.1]], nobelcard: [[O.award, 3.6, -3.6], [2.2, 0.9, 0.1]],
};
const t = T;
export const TAKES: Take[] = [
  {name: 'date', why: 'July 1984, Western Australia: the hospital street', keys: [
    K(R.date, ['youngman', 'woman'], 'MS', -10, 5, 40, {push: 1.03}),
    K(R.west, 'youngman', 'MCU', 8, 4, 36, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'docs', why: 'cut: the doctors believe stress and spicy food cause ulcers', keys: [
    K(R.docs, 'prop:docsrow', 'MS', -8, 4, 40, {push: 1.03}),
    K(R.stress, ['magee', 'prop:stresscard'], 'MS', -10, 5, 38, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.03}),
    K(t('stress', 'spicy'), ['goldman', 'prop:spicycard'], 'MS', 8, 5, 38, {move: 'arc', lead: 0.2, dur: 0.8})]},
  {name: 'marshall', why: 'cut: Marshall at the lab bench thinks a bacterium is to blame', keys: [
    K(R.marshall, 'youngman', 'MS', -8, 4, 38, {push: 1.04}),
    K(t('marshall', 'bacterium'), ['youngman', 'prop:bugcard'], 'MS', 6, 5, 38, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.03})]},
  {name: 'nobody', why: 'cut: back to the doctors - almost nobody agrees', keys: [
    K(R.nobody, 'prop:docsrow', 'MS', 8, 4, 40, {push: 1.03})]},
  {name: 'drank', why: 'cut: the lab - he drinks the dish, falls ill, the scope confirms it', keys: [
    K(R.drank, 'youngman', 'MS', -8, 4, 38, {push: 1.04}),
    K(t('drank', 'drank'), 'youngman', 'MCU', 0, 3, 32, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
    K(R.patient, 'youngman', 'MCU', 8, 3, 32, {move: 'arc', lead: 0.1, dur: 0.6}),
    K(R.ill, 'youngman', 'MCU', -6, 3, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05}),
    K(R.scope, ['youngman', 'prop:screen'], 'MS', -10, 4, 38, {move: 'arc', lead: 0.2, dur: 0.8})]},
  {name: 'nobel', why: 'cut: the Nobel Prize in Medicine, shared with Robin Warren', keys: [
    K(R.nobel, ['youngman', 'goldman'], 'MS', 10, 5, 40, {push: 1.04}),
    K(t('nobel', 'Nobel'), 'prop:nobelcard', 'MS', 0, 4, 38, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.03})]},
  {name: 'proof', why: 'cut: back in the lab - the best proof is the one you test on yourself', keys: [
    K(R.proof, 'youngman', 'MS', -8, 4, 38, {push: 1.04}),
    K(t('proof', 'test'), 'youngman', 'MCU', 4, 3, 32, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
