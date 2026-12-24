import { SxProps, Theme } from '@mui/material';

type Key = 'sectionContainer' | 'experienceContainer';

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
  experienceContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    width: '100%',
  }
};