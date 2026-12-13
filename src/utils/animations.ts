import { keyframes } from '@mui/material';

const fadeInKeyframes = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

// Opacity-only animation: runs on the compositor, so it stays smooth without layout or paint work.
// `both` keeps the element hidden until the animation starts, avoiding a flash of content.
export const fadeIn = {
  animation: `${fadeInKeyframes} 0.8s ease-out both`,
  '@media (prefers-reduced-motion: reduce)': {
    animation: 'none',
  },
};
