import { SxProps, Theme } from '@mui/material';

type Key = 'button' | 'icon';

export const styles: Record<Key, SxProps<Theme>> = {
  button: (theme: Theme) => ({
    appearance: 'none',
    display: 'grid',
    placeItems: 'center',
    width: '2rem',
    height: '2rem',
    margin: 0,
    padding: 0,
    border: 0,
    borderRadius: '50%',
    background: 'none',
    color: theme.palette.text.secondary,
    cursor: 'pointer',
    '&:hover': { color: theme.palette.text.disabled },
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.text.disabled}`,
      // Inside the button: the header clips what sticks out, and the next link is close.
      outlineOffset: '-1px',
    },
    '@media print': { display: 'none' },
  }),
  icon: { fontSize: '1.875rem' },
};
