// SOUND EFFECTS - "The Great Smog of London": each cue starts on the exact frame of its on-screen event; whooshes start 0.12 s before the cut.
import {type Sfx, cue, WHOOSH_LEAD as L} from '../../engine/audio/sfx_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const SFX: Sfx[] = [
  cue(R.coal - L, 'whoosh', 'cut into the living room', 0.28),
  cue(R.wind - L, 'whoosh', 'cut back to the street', 0.28),
  cue(t('wind', 'stopped') + 0.1, 'thud', 'the flag drops limp', 0.25),
  cue(t('fog', 'thick'), 'whoosh_soft', 'the yellow fog rolls in', 0.28),
  cue(t('toll', '4000') + 0.05, 'pop', 'the 4,000 card pops up', 0.26),
  cue(t('later', '12000') + 0.05, 'pop', 'the card changes to 12,000', 0.26),
  cue(R.law - L, 'whoosh', 'cut to Parliament', 0.28),
  cue(t('law', 'Clean') + 0.05, 'stamp', 'the Clean Air Act card slams up', 0.28),
  cue(R.clear - L, 'whoosh', 'cut back to the street as the fog lifts', 0.28),
  cue(t('clear', 'skies'), 'chime_up', 'the sky clears', 0.26),
];
