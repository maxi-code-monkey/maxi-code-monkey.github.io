import { SxProps, Theme } from '@mui/material';

import { fadeInUp } from '../../utils/animations';

type Key = 'cardContainer' | 'years' | 'position' | 'descParagraph' | 'pillsContainer' | 'rightColumn' | 'cardContainerWithPointer';

const defaultCardStyling: SxProps<Theme> = (theme: Theme) => ({
  borderRadius: '0.5rem',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  padding: '1.5rem',
  border: '1px solid transparent',
  // Hidden until the card scrolls into view; `.visible` plays the staggered entrance.
  opacity: 0,
  pointerEvents: 'none',
  '@media print': { opacity: 1, pointerEvents: 'auto' },
  '&.visible': {
    pointerEvents: 'auto',
    ...fadeInUp,
    animationDelay: 'var(--entrance-delay, 0ms)',
    opacity: 1,
  },
  transition: theme.transitions.create(['transform', 'box-shadow', 'border-color'], {
    duration: theme.transitions.duration.standard,
  }),
  '&:hover': {
    borderColor: theme.palette.text.secondary,
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
  },
  '@media (prefers-reduced-motion: reduce)': {
    transition: 'none',
    '&:hover': {
      borderColor: theme.palette.text.secondary,
      transform: 'none',
    },
  },
});

export const styles: Record<Key, SxProps<Theme>> = {
  cardContainer: (theme: Theme) => ({
    ...defaultCardStyling(theme),
  }),
  cardContainerWithPointer: (theme: Theme) => ({
    ...defaultCardStyling(theme),
    cursor: 'pointer',
  }),
  years: (theme: Theme) => ({
    fontSize: '1rem',
    color: theme.palette.text.secondary
  }),
  position: (theme: Theme) => ({
    color: theme.palette.text.primary
  }),
  descParagraph: (theme: Theme) => ({
    color: theme.palette.text.secondary,
    fontSize: '1rem'
  }),
  pillsContainer: () => ({
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
    height: 0,
    visibility: 'hidden',
    opacity: 0,
    transition: 'visibility 0s, opacity 0.75s linear',
    '&.hovered': {
      visibility: 'visible',
      opacity: 1,
      height: 'auto',
    }
  }),
  rightColumn: () => ({
    paddingTop: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }),
};