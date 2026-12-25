import { alpha, SxProps, Theme } from '@mui/material';

import { FONT_DISPLAY } from '../../constants/fonts';
import { REDUCED_MOTION } from '../../constants/media-queries';

import type { CardSize } from './types';

type Key = 'card' | 'image' | 'content' | 'name' | 'open' | 'text' | 'link' | 'themeSwitch';

/**
 * How opaque the shade is where the text starts. Any less, and links lose their 4.5:1 of contrast
 * in the light theme over a black screenshot.
 */
const SHADE = 0.94;
/** The width of the text beside the image, with the card's padding. Narrow cards keep some image clear. */
const TEXT_WIDTH = 'min(17.5rem, 56%)';
/** The height of the shade above the text. Leaves room for the Night/Day switch too. */
const FADE = '5rem';

export const styles: Record<Key, SxProps<Theme>> = {
  card: (theme: Theme) => ({
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    borderRadius: '1rem',
    border: `1px solid ${alpha(theme.palette.text.disabled, 0.25)}`,
    backgroundColor: theme.palette.secondary.dark,
    transition: theme.transitions.create('border-color'),
    '&:hover, &:focus-within': { borderColor: theme.palette.text.disabled },
    '&:hover > img': { transform: 'scale(1.03)' },
    [REDUCED_MOTION]: { transition: 'none' },
    // Browsers leave the shade out, so the text goes under the image.
    '@media print': { display: 'block', breakInside: 'avoid' },
  }),
  image: (theme: Theme) => ({
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'var(--poster-focus)',
    // The alternative text, while there is no image.
    color: theme.palette.text.primary,
    transition: theme.transitions.create('transform', { duration: 500 }),
    [REDUCED_MOTION]: { transition: 'none' },
    '@media print': { position: 'static', display: 'block', height: '14rem' },
  }),
  // Not positioned, so that the name's button stretches over the card and not over the text. As a
  // flex item, its `zIndex` still puts it over the image. The shade is its background, and
  // so it always covers the text, however long that is.
  content: (theme: Theme) => ({
    zIndex: 1,
    flex: 1,
    minWidth: 0,
    alignSelf: 'flex-end',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    padding: `${FADE} 1.25rem 1.25rem`,
    background: `linear-gradient(to top, ${theme.palette.background.default}, ${alpha(
      theme.palette.background.default,
      SHADE
    )} calc(100% - ${FADE}), ${alpha(theme.palette.background.default, 0)})`,
    '@media print': { padding: '1rem', background: 'none' },
  }),
  name: {
    fontSize: '1.375rem',
    fontFamily: FONT_DISPLAY,
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: '-0.02em',
    overflowWrap: 'anywhere',
  },
  open: (theme: Theme) => ({
    appearance: 'none',
    border: 0,
    margin: 0,
    padding: 0,
    background: 'none',
    font: 'inherit',
    letterSpacing: 'inherit',
    textAlign: 'left',
    color: theme.palette.text.disabled,
    cursor: 'pointer',
    '&::after': { content: '""', position: 'absolute', inset: 0, borderRadius: '1rem' },
    '&:focus-visible': { outline: 'none' },
    // Two tones, to be seen over any screenshot.
    '&:focus-visible::after': {
      outline: `3px solid ${theme.palette.text.disabled}`,
      outlineOffset: '-3px',
      boxShadow: `inset 0 0 0 6px ${theme.palette.background.default}`,
    },
  }),
  text: (theme: Theme) => ({
    margin: '0.5rem 0 0.75rem',
    maxWidth: '60ch',
    fontSize: '1.0625rem',
    lineHeight: 1.5,
    color: theme.palette.text.primary,
  }),
  // Over the stretched button.
  link: { position: 'relative', zIndex: 1, alignSelf: 'flex-start' },
  themeSwitch: (theme: Theme) => ({
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    zIndex: 2,
    borderRadius: '99px',
    backgroundColor: theme.palette.background.default,
    '@media print': { display: 'none' },
  }),
};

/** The text beside the image. On one column there is no room for it, and the text stays below. */
const besideImage = (theme: Theme) => ({
  [`@media screen and (min-width: ${theme.breakpoints.values.sm}px)`]: {
    '& .content': {
      alignSelf: 'stretch',
      paddingTop: '1.25rem',
      paddingRight: `max(1.25rem, calc(100% - ${TEXT_WIDTH}))`,
      background: `linear-gradient(to right, ${theme.palette.background.default}, ${alpha(
        theme.palette.background.default,
        SHADE
      )} ${TEXT_WIDTH}, ${alpha(theme.palette.background.default, 0)} calc(${TEXT_WIDTH} + min(7rem, 22%)))`,
    },
  },
});

const oneRow = { minHeight: { xs: '16rem', sm: 0 } };

export const sizeStyles: Record<CardSize, SxProps<Theme>> = {
  large: {
    gridColumn: { sm: 'span 2' },
    gridRow: { sm: 'span 2' },
    minHeight: { xs: '27rem', sm: 0 },
    '& .content': { paddingInline: { md: '1.75rem' }, paddingBottom: { md: '1.75rem' } },
    '& .name': { fontSize: '2.25rem' },
    '@media print': { '& > img': { height: '22rem' } },
  },
  full: (theme: Theme) => ({
    ...oneRow,
    ...besideImage(theme),
    gridColumn: { sm: 'span 2', md: 'span 4' },
  }),
  wide: (theme: Theme) => ({ ...oneRow, ...besideImage(theme), gridColumn: { sm: 'span 2' } }),
  small: oneRow,
};
