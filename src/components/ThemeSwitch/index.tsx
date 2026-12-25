import React from 'react';
import { Box } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeIcon from '@mui/icons-material/LightModeOutlined';

import { useThemeMode } from '../../utils/useThemeMode';

import { styles } from './styles';

/** Changes the site's theme. Its icon and its name are those of the theme it changes to. */
const ThemeSwitch = () => {
  const { mode, toggleMode } = useThemeMode();
  const next = mode === 'dark' ? 'light' : 'dark';
  const Icon = next === 'light' ? LightModeIcon : DarkModeIcon;

  return (
    <Box
      component="button"
      type="button"
      aria-label={`Switch to ${next} theme`}
      onClick={toggleMode}
      sx={styles.button}
    >
      <Icon sx={styles.icon} />
    </Box>
  );
};

export default ThemeSwitch;
