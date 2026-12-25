import { alpha, SxProps, Theme } from '@mui/material';

import { FONT_DISPLAY, FONT_MONO } from '../../constants/fonts';
import { REDUCED_MOTION } from '../../constants/media-queries';
import { fadeIn } from '../../utils/animations';
import { commit } from '../../utils/commitHistory';

type Key =
  | 'card'
  | 'heading'
  | 'toggle'
  | 'title'
  | 'employer'
  | 'position'
  | 'years'
  | 'chevron'
  | 'panel'
  | 'panelOpen'
  | 'panelClip'
  | 'panelContent'
  | 'description'
  | 'paragraph'
  | 'link';

const COMMIT_SIZE = '1rem';

export const styles: Record<Key, SxProps<Theme>> = {
  card: (theme: Theme) => ({
    scrollMarginTop: '1rem',
    borderRadius: '0.75rem',
    border: '1px solid transparent',
    color: theme.palette.text.secondary,
    // Hidden until the card scrolls into view; `.visible` plays the staggered entrance.
    opacity: 0,
    pointerEvents: 'none',
    '&.visible': {
      pointerEvents: 'auto',
      ...fadeIn,
      animationDelay: 'var(--entrance-delay, 0ms)',
      opacity: 1,
    },
    transition: theme.transitions.create(['background-color', 'border-color']),
    '&:hover, &.open': { color: theme.palette.text.primary },
    '&:hover:not(.open)': { backgroundColor: alpha(theme.palette.text.primary, 0.05) },
    '&.open': {
      backgroundColor: theme.palette.secondary.dark,
      borderColor: alpha(theme.palette.success.main, 0.6),
      borderLeft: `5px solid ${theme.palette.success.main}`,
    },
    '&.open .employer': {
      color: theme.palette.success.main,
      fontSize: 'clamp(2rem, 4vw, 3.25rem)',
      transition: theme.transitions.create(['font-size', 'color']),
    },
    '&.open .employer::before': commit(COMMIT_SIZE, theme.palette.success.main),
    '&.open .chevron': { transform: 'rotate(180deg)' },
    [REDUCED_MOTION]: {
      transition: 'none',
      '&.open .employer, & .panel, & .chevron': { transition: 'none' },
    },
    '@media print': {
      opacity: 1,
      '& .panel': { gridTemplateRows: '1fr', visibility: 'visible' },
    },
  }),
  heading: { padding: 0, fontSize: 'inherit', lineHeight: 'inherit' },
  toggle: (theme: Theme) => ({
    appearance: 'none',
    background: 'none',
    border: 0,
    margin: 0,
    font: 'inherit',
    color: 'inherit',
    textAlign: 'left',
    cursor: 'pointer',
    width: '100%',
    display: 'flex',
    flexDirection: { xs: 'column', md: 'row' },
    justifyContent: 'space-between',
    alignItems: { md: 'center' },
    gap: '0.75rem 1.5rem',
    padding: { xs: '1rem', md: '1.25rem 2rem' },
    borderRadius: '0.75rem',
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.text.disabled}`,
      outlineOffset: '-2px',
    },
  }),
  title: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  employer: (theme: Theme) => ({
    fontFamily: FONT_DISPLAY,
    fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
    fontWeight: 800,
    lineHeight: 1,
    letterSpacing: '-0.03em',
    '&::before': {
      ...commit(COMMIT_SIZE, theme.palette.info.main, theme.palette.background.default),
      // Level with the middle of the name's first line, whatever its size.
      marginTop: `calc(0.5em - ${COMMIT_SIZE} / 2)`,
    },
  }),
  position: { fontSize: '1.125rem', lineHeight: 1.3 },
  years: (theme: Theme) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.75rem',
    // Keeps the longest dates on one line on the narrowest phones.
    fontSize: { xs: 'clamp(0.8125rem, 4.1vw, 1rem)', md: '1rem' },
    whiteSpace: 'nowrap',
    color: theme.palette.text.secondary,
    fontFamily: FONT_MONO,
  }),
  chevron: (theme: Theme) => ({ transition: theme.transitions.create('transform') }),
  // Closing is instant so the newly opened card can be kept in view straight away.
  panel: { display: 'grid', gridTemplateRows: '0fr', visibility: 'hidden' },
  // Animating the row from 0fr to 1fr opens the panel to its natural height.
  panelOpen: (theme: Theme) => ({
    display: 'grid',
    gridTemplateRows: '1fr',
    visibility: 'visible',
    transition: theme.transitions.create('grid-template-rows'),
  }),
  panelClip: { overflow: 'hidden', minHeight: 0 },
  panelContent: {
    display: 'grid',
    gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 15rem' },
    gap: { xs: '2rem', md: '3rem' },
    padding: { xs: '0.5rem 1rem 1.5rem', md: '0.75rem 2rem 2rem' },
  },
  description: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    maxWidth: '65ch',
  },
  paragraph: (theme: Theme) => ({
    color: theme.palette.text.primary,
    fontSize: '1.0625rem',
    lineHeight: 1.6,
  }),
  link: { marginTop: '0.5rem' },
};
