import { SxProps, Theme } from '@mui/material';

type Key = 'sectionContainer' | 'projects';

export const styles: Record<Key, SxProps<Theme>> = {
  sectionContainer: { textAlign: 'left', paddingBlockStart: '100px' },
  projects: { display: 'flex', flexDirection: 'column', gap: { xs: '4rem', md: '6rem' } },
};
