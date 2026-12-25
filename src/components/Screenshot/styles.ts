import { SxProps, Theme } from '@mui/material';

import { screenFrame } from '../../utils/personalProjects';

type Key = 'image';

export const styles: Record<Key, SxProps<Theme>> = {
  image: screenFrame,
};
