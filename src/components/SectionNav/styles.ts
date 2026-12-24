import { SxProps, Theme } from '@mui/material';

import { CONTENT_PADDING_X } from '../../constants/layout';

type Key = 'container' | 'link';

// Phones in landscape: the bar must not take the height the compact header frees.
const SHORT_SCREEN = '@media (max-height: 480px)';

export const styles: Record<Key, SxProps<Theme>> = {
  container: (theme: Theme) => ({
    display: 'grid',
    gridAutoFlow: 'column',
    gridAutoColumns: 'minmax(0, 1fr)',
    flexShrink: 0,
    // Before the sections in the document, below them on screen.
    order: 1,
    backgroundColor: theme.palette.background.default,
    borderTop: `1px solid ${theme.palette.secondary.dark}`,
    paddingInline: { md: CONTENT_PADDING_X },
    '@media print': { display: 'none' },
  }),
  link: (theme: Theme) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.25rem',
    padding: '0.5rem 0.125rem',
    borderTop: '2px solid transparent',
    color: theme.palette.text.secondary,
    fontSize: { xs: '0.75rem', sm: '0.875rem' },
    lineHeight: 1.15,
    textAlign: 'center',
    textDecoration: 'none',
    [theme.breakpoints.up('md')]: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: '0.5rem',
      minHeight: '2.75rem',
      padding: '0 0.125rem',
      whiteSpace: 'nowrap',
    },
    '&:hover': { color: theme.palette.text.primary },
    '&[aria-current]': {
      color: theme.palette.text.disabled,
      borderColor: theme.palette.text.disabled,
    },
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.text.disabled}`,
      outlineOffset: '-2px',
    },
    [SHORT_SCREEN]: {
      justifyContent: 'center',
      minHeight: '2.75rem',
      padding: '0 0.125rem',
      '& .icon': { display: 'none' },
    },
  }),
};
