import { SxProps, Theme } from '@mui/material';

type Key = 'container';

export const styles: Record<Key, SxProps<Theme>> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '90vh',
    justifyContent: 'center',
    alignItems: 'center',
  },
};
