import { alpha, SxProps, Theme } from '@mui/material';

type Key = 'group' | 'option';

export const styles: Record<Key, SxProps<Theme>> = {
  group: (theme: Theme) => ({
    display: 'inline-flex',
    padding: '3px',
    borderRadius: '99px',
    border: `1px solid ${alpha(theme.palette.text.secondary, 0.4)}`,
  }),
  option: (theme: Theme) => ({
    appearance: 'none',
    border: 0,
    margin: 0,
    font: 'inherit',
    fontSize: '0.9375rem',
    cursor: 'pointer',
    minHeight: '2.75rem',
    padding: '0 1rem',
    borderRadius: '99px',
    background: 'none',
    color: theme.palette.text.primary,
    '&[aria-pressed="true"]': {
      backgroundColor: theme.palette.text.primary,
      color: theme.palette.background.default,
      // Browsers leave the background out, unless the visitor asks for it.
      '@media print': {
        color: theme.palette.text.primary,
        backgroundColor: 'transparent',
        textDecoration: 'underline',
      },
    },
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.text.disabled}`,
      outlineOffset: '2px',
    },
  }),
};
