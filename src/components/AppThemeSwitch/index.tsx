import React from 'react';
import { Box } from '@mui/material';

import { APP_THEME_LABELS, AppTheme } from '../../constants/personal-projects';

import { styles } from './styles';

const OPTIONS: AppTheme[] = ['night', 'day'];

interface Props {
  value: AppTheme;
  onChange: (value: AppTheme) => void;
}

/** Chooses which of the app's themes the screenshots show. */
const AppThemeSwitch = ({ value, onChange }: Props) => (
  <Box role="group" aria-label="Screenshot theme" sx={styles.group}>
    {OPTIONS.map((option) => (
      <Box
        key={option}
        component="button"
        type="button"
        aria-pressed={option === value}
        onClick={() => onChange(option)}
        sx={styles.option}
      >
        {APP_THEME_LABELS[option]}
      </Box>
    ))}
  </Box>
);

export default AppThemeSwitch;
