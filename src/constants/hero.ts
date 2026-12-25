import { STAGES } from './launch-illustration';
import { firstName } from './profile';

/** Seconds between a word of the headline and the next. */
export const WORD_STEP = 0.05;
// Lets a word settle before it changes colour.
export const HIGHLIGHT_DELAY = 0.3;

// A part with a stage is highlighted, as a line removed or added in a diff, when that stage of
// the illustration starts.
export const HEADLINE: {
  text: string;
  highlight?: { stage: keyof typeof STAGES; change: 'removed' | 'added' };
}[] = [
  { text: `Hi, I'm ${firstName}. I build web apps from` },
  { text: 'idea', highlight: { stage: 'Idea', change: 'removed' } },
  { text: 'to' },
  { text: 'launch.', highlight: { stage: 'Launch', change: 'added' } },
];
