import { STAGES } from './launch-illustration';
import { firstName } from './profile';

/** Seconds between a word of the headline and the next. */
export const WORD_STEP = 0.05;
// Lets a word settle before it changes colour.
export const HIGHLIGHT_DELAY = 0.3;

// A part with a stage is highlighted when that stage of the illustration starts.
export const HEADLINE: { text: string; stage?: keyof typeof STAGES }[] = [
  { text: `Hi, I'm ${firstName}. I build web apps from` },
  { text: 'idea', stage: 'Idea' },
  { text: 'to' },
  { text: 'launch.', stage: 'Launch' },
];
