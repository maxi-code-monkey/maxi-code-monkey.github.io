import { SxProps, Theme } from '@mui/material';

type Key = 'sectionContainer' | 'message' ;

export const styles: Record<Key, SxProps<Theme>> = {
  sectionContainer: (theme: Theme) => ({
    minHeight: '600px',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  }),
  message: (theme: Theme) => ({
    paddingBottom: '50px',
    color: theme.palette.text.secondary,
    maxWidth: '600px',
    ':first-of-type': {
      paddingBottom: '20px',
    }
  })
};