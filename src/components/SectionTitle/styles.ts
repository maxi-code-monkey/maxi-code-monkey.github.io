import { SxProps, Theme } from '@mui/material';

type Key = 'name' | 'container';

export const styles: Record<Key, SxProps<Theme>> = {
  name: (theme: Theme) => ({
    color: theme.palette.text.primary,
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.text.disabled}`,
      outlineOffset: 0,
    },
  }),
  container: {
    display: 'flex',
    margin: '10px 0 40px',
  }
};