import { SxProps, Theme } from '@mui/material';

type Key = 'sectionContainer' | 'poster' | 'mosaic';

export const styles: Record<Key, SxProps<Theme>> = {
  sectionContainer: {
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    // Section titles alternate sides: this one is on the right.
    alignItems: 'flex-end',
    paddingBlockStart: '100px',
  },
  poster: { width: '100%' },
  mosaic: {
    width: '100%',
    display: 'grid',
    gridTemplateColumns: {
      xs: 'minmax(0, 1fr)',
      sm: 'repeat(2, minmax(0, 1fr))',
      md: 'repeat(4, minmax(0, 1fr))',
    },
    // A row grows if its text needs it, for example with a larger font.
    gridAutoRows: { sm: 'minmax(17rem, auto)' },
    gap: '1rem',
    '@media print': { gridAutoRows: 'auto' },
  },
};
