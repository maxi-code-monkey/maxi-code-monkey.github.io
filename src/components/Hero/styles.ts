import { keyframes, SxProps, Theme } from '@mui/material';

import { fadeInKeyframes, highlightKeyframes, playOnce, startAt } from '../../utils/animations';

type Key =
  | 'container'
  | 'headline'
  | 'word'
  | 'highlightedWord'
  | 'risingWord'
  | 'facts'
  | 'actions';

const rise = keyframes`from { transform: translateY(110%); }`;

// Clips the word while it rises. The padding leaves room for descenders.
const wordMask = {
  display: 'inline-block',
  overflow: 'hidden',
  verticalAlign: 'top',
  paddingBottom: '0.12em',
  marginBottom: '-0.12em',
};

export const styles: Record<Key, SxProps<Theme>> = {
  container: {
    display: 'grid',
    width: '100%',
    // The first column is never narrower than its two buttons; the illustration shrinks instead.
    gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(31rem, 1.15fr) minmax(0, 1fr)' },
    alignItems: 'center',
    gap: { xs: '2.5rem', md: '3rem' },
    paddingBottom: { xs: '3rem', md: '4rem' },
  },
  headline: (theme: Theme) => ({
    maxWidth: '17ch',
    // The height limit keeps both buttons visible on arrival on short laptop screens.
    fontSize: { xs: 'clamp(2.25rem, 1.4rem + 3.4vw, 3.5rem)', md: 'min(4.6vw, 3.75rem, 8vh)' },
    fontWeight: 700,
    lineHeight: 1.08,
    letterSpacing: '-0.03em',
    color: theme.palette.text.primary,
  }),
  word: wordMask,
  highlightedWord: (theme: Theme) => ({
    ...wordMask,
    color: theme.palette.text.disabled,
    ...playOnce(highlightKeyframes, 0.5),
  }),
  risingWord: { display: 'inline-block', ...playOnce(rise, 0.7) },
  facts: (theme: Theme) => ({
    marginTop: '1.25rem',
    maxWidth: '44ch',
    fontSize: '1.125rem',
    lineHeight: 1.5,
    color: theme.palette.text.secondary,
    ...playOnce(fadeInKeyframes, 0.6),
    ...startAt(0.5),
  }),
  actions: {
    display: 'flex',
    flexDirection: { xs: 'column', sm: 'row' },
    gap: '0.75rem',
    marginTop: '1.5rem',
    ...playOnce(fadeInKeyframes, 0.6),
    ...startAt(0.6),
  },
};
