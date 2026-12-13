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
