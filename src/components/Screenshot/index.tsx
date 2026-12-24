import React from 'react';
import { Box } from '@mui/material';

import { APP_THEME_LABELS, AppTheme, ProjectScreen } from '../../constants/personal-projects';

import { styles } from './styles';

interface Props {
  screen: ProjectScreen;
  appTheme: AppTheme;
}

/** One of a project's screens. Keeps its size while the image loads or changes theme. */
const Screenshot = ({ screen, appTheme }: Props) => (
  <Box
    component="img"
    src={screen[appTheme]}
    alt={`${screen.alt} (${APP_THEME_LABELS[appTheme]} theme)`}
    sx={styles.image}
  />
);

export default Screenshot;
