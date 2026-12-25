import { keyframes } from '@mui/material';

import { PREFERS_REDUCED_MOTION, REDUCED_MOTION } from '../constants/media-queries';

const ENTRANCE_DURATION = '1.25s';

export const fadeInKeyframes = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const fadeUpKeyframes = keyframes`
  from {
    transform: translateY(24px);
  }
  to {
    transform: translateY(0);
  }
`;

// Fade-in and fade-up run together with the same duration.
// Only opacity and transform are animated, so the browser runs them on the compositor
// without layout or paint work. `backwards` keeps the element hidden and offset until the
// animations start, and drops the transform once they finish so it leaves no lasting
// stacking context behind.
export const fadeInUp = {
  animation: `${fadeInKeyframes} ${ENTRANCE_DURATION} ease-out backwards, ${fadeUpKeyframes} ${ENTRANCE_DURATION} ease-out backwards`,
  [REDUCED_MOTION]: {
    animation: 'none',
  },
  // Printing halfway through would leave it faint.
  '@media print': { animation: 'none' },
};

// Without the movement, for what has a commit on the branch line or contains one.
export const fadeIn = {
  animation: `${fadeInKeyframes} ${ENTRANCE_DURATION} ease-out backwards`,
  [REDUCED_MOTION]: {
    animation: 'none',
  },
  // Printing halfway through would leave it faint.
  '@media print': { animation: 'none' },
};

const STAGGER_STEP_MS = 120;
const STAGGER_MAX_STEPS = 3;

// Delay for the nth item of a staggered list. Capped so items further down the list
// don't wait noticeably once they scroll into view.
export const staggerDelay = (index: number) =>
  `${Math.min(index, STAGGER_MAX_STEPS) * STAGGER_STEP_MS}ms`;

// Turns text to its own colours, starting from its parent's.
export const highlightKeyframes = keyframes`from { color: inherit; background-color: transparent; }`;

// For a sequence that plays once and settles on the element's own styles. Set `animationDelay`
// on the element to place it in the sequence: `backwards` holds the first keyframe until then.
// With reduced motion and in print there is no animation, only the settled state.
export const playOnce = (animation: ReturnType<typeof keyframes>, seconds: number) => ({
  animation: `${animation} ${seconds}s cubic-bezier(0.2, 0.8, 0.2, 1) backwards`,
  [`@media print, ${PREFERS_REDUCED_MOTION}`]: { animation: 'none' },
});

export const startAt = (seconds: number) => ({ animationDelay: `${seconds}s` });
