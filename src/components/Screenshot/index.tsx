import React from 'react';
import { Box, SxProps, Theme } from '@mui/material';

import { APP_THEME_LABELS } from '../../constants/personal-projects';
import type { AppTheme, ProjectScreen } from '../../modules/PersonalProjects/types';

import { styles } from './styles';

interface Props {
  screen: ProjectScreen;
  /** Makes no difference to a screen with a single look. */
  appTheme: AppTheme;
  /** Waits until the visitor gets near it. */
  isLazy?: boolean;
  /** Replaces the frame it has by default. */
  sx?: SxProps<Theme>;
}

/** One of a project's screens. Keeps its size while the image loads or changes theme. */
const Screenshot = ({ screen, appTheme, isLazy = false, sx = styles.image }: Props) => (
  <Box
    component="img"
    // Before `src`, or some browsers start loading the image straight away.
    loading={isLazy ? 'lazy' : undefined}
    src={screen.image ?? screen[appTheme]}
    alt={screen.image ? screen.alt : `${screen.alt} (${APP_THEME_LABELS[appTheme]} theme)`}
    sx={sx}
  />
);

export default Screenshot;
