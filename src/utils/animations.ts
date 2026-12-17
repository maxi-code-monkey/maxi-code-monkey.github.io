import { keyframes } from '@mui/material';

const ENTRANCE_DURATION = '1.25s';

const fadeInKeyframes = keyframes`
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
  '@media (prefers-reduced-motion: reduce)': {
    animation: 'none',
  },
};

const STAGGER_STEP_MS = 120;
const STAGGER_MAX_STEPS = 3;

// Delay for the nth item of a staggered list. Capped so items further down the list
// don't wait noticeably once they scroll into view.
export const staggerDelay = (index: number) =>
  `${Math.min(index, STAGGER_MAX_STEPS) * STAGGER_STEP_MS}ms`;
