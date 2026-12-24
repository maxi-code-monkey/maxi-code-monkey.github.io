import { SxProps, Theme } from '@mui/material';

type Key = 'sectionContainer' | 'projects';

export const styles: Record<Key, SxProps<Theme>> = {
  sectionContainer: {
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    // Section titles alternate sides: this one is on the right.
    alignItems: 'flex-end',
    paddingBlockStart: '100px',
  },
  projects: {
    display: 'flex',
    flexDirection: 'column',
    gap: { xs: '4rem', md: '6rem' },
    width: '100%',
  },
};
