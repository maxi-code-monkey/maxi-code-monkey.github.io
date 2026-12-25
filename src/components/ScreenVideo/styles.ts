import { SxProps, Theme } from '@mui/material';

import { screenFrame } from '../../utils/screenFrame';

type Key = 'video';

export const styles: Record<Key, SxProps<Theme>> = {
  video: screenFrame,
};
