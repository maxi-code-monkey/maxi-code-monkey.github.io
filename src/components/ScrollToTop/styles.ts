import { SxProps, Theme } from '@mui/material';

type Key = 'container' | 'fab' | 'icon';

export const styles: Record<Key, SxProps<Theme>> = {
  container: {
    position: 'fixed',
    bottom: '16px',
    right: '50%',
  },
  fab: (theme: Theme) => ({
    minHeight: '25px',
    width: 'auto',
    borderRadius: '25px',
    backgroundColor: theme.palette.background.default,
    color: theme.palette.text.disabled,
    padding: '15px',
    textTransform: 'capitalize',
    '&:hover': {
      backgroundColor: theme.palette.background.default,
      border: `0.5px solid ${theme.palette.text.disabled}`,
    }
  }),
  icon: (theme: Theme) => ({
    color: theme.palette.text.disabled,
  }),
};