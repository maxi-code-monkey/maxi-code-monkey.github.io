import { keyframes, SxProps, Theme } from '@mui/material';

import { fadeInKeyframes, highlightKeyframes, playOnce } from '../../utils/animations';

type Key = 'container' | 'stages';

const draw = keyframes`from { stroke-dashoffset: 1; }`;
const pop = keyframes`
  from { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.08); }
`;
const grow = keyframes`from { transform: scaleX(0); }`;
const lift = keyframes`from { transform: translateY(14px); }`;
const ring = keyframes`
  from { opacity: 0; transform: scale(0.6); }
  10% { opacity: 0.9; }
  to { opacity: 0; transform: scale(3.2); }
`;

// These styles are the finished picture; the animations only lead up to it.
export const styles: Record<Key, SxProps<Theme>> = {
  container: (theme: Theme) => ({
    width: '100%',
    // Limited by height too, for short laptop screens.
    maxWidth: { xs: '26rem', md: 'min(100%, 52vh)' },
    justifySelf: { md: 'end' },
    // Holds everything on its first frame until it comes into view.
    // Doubled `&`: the `animation` shorthands below reset the play state, so this has to beat them.
    '&&:not(.visible) *': { animationPlayState: 'paused' },

    '& svg': { display: 'block', width: '100%', overflow: 'visible' },
    '& svg *': { transformBox: 'fill-box', transformOrigin: 'center' },

    '& .sketch': {
      fill: 'none',
      stroke: theme.palette.text.secondary,
      strokeWidth: 2,
      strokeDasharray: 1,
    },
    '& .wire': { fill: 'none', stroke: theme.palette.text.secondary, strokeWidth: 1.5 },
    '& .surface': { fill: theme.palette.secondary.dark },
    '& .light': { fill: theme.palette.text.disabled },
    '& .muted': { fill: theme.palette.text.secondary },
    '& .muted.grow': { fill: theme.palette.info.main },
    '& .accent': { fill: theme.palette.success.main },
    '& .on-accent': { fill: theme.palette.background.default },

    '& .fade': playOnce(fadeInKeyframes, 0.8),
    '& .draw': playOnce(draw, 1.1),
    '& .draw-fast': playOnce(draw, 0.6),
    '& .pop': playOnce(pop, 0.5),
    '& .grow': { ...playOnce(grow, 0.5), transformOrigin: 'left' },
    '& .lift': playOnce(lift, 0.8),
    '& .ring': { ...playOnce(ring, 0.7), opacity: 0 },
    '& .stage': { ...playOnce(highlightKeyframes, 0.4), color: theme.palette.text.disabled },
  }),
  stages: (theme: Theme) => ({
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '1rem',
    fontSize: '0.9375rem',
    color: theme.palette.text.secondary,
  }),
};
