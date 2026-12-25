import { SxProps, Theme } from '@mui/material';

import { screenFrame } from '../../utils/screenFrame';

type Key = 'image';

export const styles: Record<Key, SxProps<Theme>> = {
  image: screenFrame,
};
