import { SxProps, Theme } from '@mui/material';

import { fadeInUp } from '../../utils/animations';

type Key = 'sectionContainer' | 'message' | 'textContainer';

export const styles: Record<Key, SxProps<Theme>> = {
  sectionContainer: (theme: Theme) => ({
    ...fadeInUp,
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: { xs: '0 1rem', md: 0 },
  }),
  message: (theme: Theme) => ({
    padding: { xs: '0 30px 20px 30px', md: '0 0 20px' },
    maxWidth: { md: '65ch' },
    lineHeight: '1.3',
    textAlign: 'left',
    color: theme.palette.text.secondary,
  }),
  textContainer: {
    display: 'flex',
    flexDirection: 'column'
  },
};