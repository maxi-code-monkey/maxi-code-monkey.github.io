import { SxProps, Theme } from '@mui/material';

type Key = 'sectionContainer';

export const styles: Record<Key, SxProps<Theme>> = {
  sectionContainer: () => ({
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingBlockStart: '100px',
    paddingRight: { xs: '1.5rem', md: 0 },
  }),
};