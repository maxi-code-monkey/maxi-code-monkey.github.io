import { alpha, keyframes, SxProps, Theme } from '@mui/material';

import { FONT_DISPLAY } from '../../constants/fonts';
import { fadeInKeyframes, highlightKeyframes, playOnce, startAt } from '../../utils/animations';
import { decorativeText } from '../../utils/commitHistory';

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

// A word of a diff. Its sign rises with it.
const changed = (color: string, sign: string) => ({
  color,
  backgroundColor: alpha(color, 0.15),
  '& .rising::before': { content: decorativeText(sign) },
});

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
    fontFamily: FONT_DISPLAY,
    fontSize: 'min(clamp(2.375rem, 1.4rem + 3.8vw, 4.25rem), 9vh)',
    fontWeight: 800,
    lineHeight: 1.08,
    letterSpacing: '-0.045em',
    color: theme.palette.text.primary,
  }),
  word: wordMask,
  highlightedWord: (theme: Theme) => ({
    ...wordMask,
    padding: '0 0.18em 0.08em',
    borderRadius: '0.12em',
    '&.removed': changed(theme.palette.error.main, '−'),
    '&.added': changed(theme.palette.success.main, '+'),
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
