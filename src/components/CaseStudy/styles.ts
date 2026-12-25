import { alpha, SxProps, Theme } from '@mui/material';

import { FONT_DISPLAY, FONT_MONO } from '../../constants/fonts';

type Key =
  | 'dialog'
  | 'paper'
  | 'bar'
  | 'links'
  | 'content'
  | 'heading'
  | 'name'
  | 'year'
  | 'introduction'
  | 'summary'
  | 'usage'
  | 'switches'
  | 'hidden'
  | 'screens'
  | 'screen'
  | 'caption'
  | 'architecture'
  | 'decisions'
  | 'subtitle'
  | 'text';

const SIDE_PADDING = { xs: '1rem', md: '3rem' };

export const styles: Record<Key, SxProps<Theme>> = {
  dialog: { '@media print': { display: 'none' } },
  // Rendered outside the site's scoped baseline, so it sets the font and box sizing itself.
  paper: (theme: Theme) => ({
    ...theme.typography.body1,
    fontFamily: theme.typography.fontFamily,
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.default,
    backgroundImage: 'none',
    outline: 'none',
    '&, & *, & *::before, & *::after': { boxSizing: 'border-box' },
  }),
  bar: (theme: Theme) => ({
    position: 'sticky',
    top: 0,
    zIndex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    paddingBlock: '0.625rem',
    paddingInline: SIDE_PADDING,
    backgroundColor: theme.palette.background.default,
    borderBottom: `1px solid ${alpha(theme.palette.text.secondary, 0.25)}`,
  }),
  links: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem 1.5rem',
    fontSize: '1.0625rem',
  },
  content: {
    width: '100%',
    // 1120px of content, plus the side padding.
    maxWidth: 'calc(1120px + 6rem)',
    marginInline: 'auto',
    paddingInline: SIDE_PADDING,
    paddingBlock: { xs: '2rem', md: '4rem' },
  },
  heading: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    gap: '0.75rem 1.5rem',
    marginBottom: '2rem',
  },
  name: (theme: Theme) => ({
    fontFamily: FONT_DISPLAY,
    fontSize: 'clamp(3rem, 9vw, 7rem)',
    fontWeight: 800,
    lineHeight: 1,
    letterSpacing: '-0.03em',
    color: theme.palette.text.disabled,
  }),
  year: (theme: Theme) => ({
    fontFamily: FONT_MONO,
    fontSize: { xs: '1.25rem', md: '1.75rem' },
    lineHeight: 1,
    color: theme.palette.text.secondary,
  }),
  introduction: {
    display: 'grid',
    gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 3fr) minmax(0, 2fr)' },
    gap: '3rem',
    marginBottom: '4rem',
  },
  summary: { maxWidth: '65ch', fontSize: '1.25rem', lineHeight: 1.6 },
  usage: (theme: Theme) => ({
    marginTop: '1rem',
    fontSize: '1.0625rem',
    lineHeight: 1.6,
    color: theme.palette.text.secondary,
  }),
  switches: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: '0.75rem 1rem',
    marginBottom: '1rem',
  },
  hidden: { visibility: 'hidden' },
  screens: {
    display: 'grid',
    gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
    gap: '2rem',
    marginBottom: '4.5rem',
  },
  screen: { margin: 0 },
  caption: (theme: Theme) => ({
    marginTop: '0.625rem',
    fontSize: '1rem',
    lineHeight: 1.5,
    color: theme.palette.text.secondary,
  }),
  architecture: {
    display: 'grid',
    // The diagram gets a larger share while space is tight, to keep its labels readable.
    gridTemplateColumns: {
      xs: 'minmax(0, 1fr)',
      md: 'minmax(0, 1fr) minmax(0, 2fr)',
      lg: 'minmax(0, 2fr) minmax(0, 3fr)',
    },
    alignItems: 'center',
    gap: { xs: '3rem', md: '2rem', lg: '3rem' },
    marginBottom: '4rem',
  },
  decisions: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  subtitle: {
    marginBottom: '0.375rem',
    fontSize: '1.25rem',
    fontWeight: 700,
    lineHeight: 1.3,
  },
  text: (theme: Theme) => ({
    maxWidth: '65ch',
    fontSize: '1.0625rem',
    lineHeight: 1.6,
    color: theme.palette.text.secondary,
  }),
};
