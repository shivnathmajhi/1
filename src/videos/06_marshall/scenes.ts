// SCENES - which london-kit scene each beat is in (pure data; no engine imports that loop back to @story/look).
import {shotAt} from '../../engine/core/clock';
import {O, type Scene} from '../../engine/kits/london/london';
export const BEAT_SCENE: Record<string, Scene> = {date: 'street', west: 'street', docs: 'office', stress: 'office', marshall: 'lab', nobody: 'office', drank: 'lab', patient: 'lab', ill: 'lab', scope: 'lab', nobel: 'award', proof: 'lab'};
export const sceneOf = (f: number): Scene => BEAT_SCENE[shotAt(f).name];
export const lightAt = (f: number): [number, number] => [O[sceneOf(f)], 0];
