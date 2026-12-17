// SOUND EFFECTS - "Barry Marshall and the ulcer bacterium": each cue starts on the exact frame of its on-screen event; whooshes start 0.12 s before the cut.
import {type Sfx, cue, WHOOSH_LEAD as L} from '../../engine/audio/sfx_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const SFX: Sfx[] = [
  cue(R.docs - L, 'whoosh', 'cut into the doctors\' office', 0.28),
  cue(t('stress', 'stress') + 0.05, 'pop', 'the STRESS card pops up', 0.26),
  cue(t('stress', 'spicy') + 0.05, 'pop', 'the SPICY FOOD card pops up', 0.26),
  cue(R.marshall - L, 'whoosh', 'cut to Marshall at the lab bench', 0.28),
  cue(t('marshall', 'bacterium') + 0.05, 'pop', 'the bacterium card pops up', 0.26),
  cue(R.nobody - L, 'whoosh', 'cut back to the doubting doctors', 0.28),
  cue(R.drank - L, 'whoosh', 'cut back to the lab', 0.28),
  cue(t('drank', 'drank') + 0.1, 'whoosh_soft', 'he lifts the dish and drinks', 0.26),
  cue(R.patient + 0.05, 'paper', 'the FROM A PATIENT label appears', 0.24),
  cue(t('scope', 'scope') + 0.05, 'pop', 'the scope picture appears on the screen', 0.26),
  cue(R.nobel - L, 'whoosh', 'cut to the award stage', 0.28),
  cue(t('nobel', 'Nobel') + 0.05, 'stamp', 'the Nobel card slams up', 0.28),
  cue(t('nobel', 'Nobel') + 0.45, 'chime_up', 'the gold medal pops onto the podium', 0.24),
  cue(R.proof - L, 'whoosh', 'cut back to the lab', 0.28),
  cue(t('proof', 'test') + 0.05, 'pop', 'the TEST IT ON YOURSELF card pops up', 0.26),
];
