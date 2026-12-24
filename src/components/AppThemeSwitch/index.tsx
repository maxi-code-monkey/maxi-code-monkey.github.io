import React from 'react';
import { Box } from '@mui/material';

import type { AppTheme } from '../../constants/personal-projects';

import { styles } from './styles';

const OPTIONS: { value: AppTheme; label: string }[] = [
  { value: 'night', label: 'Night' },
  { value: 'day', label: 'Day' },
];

interface Props {
  value: AppTheme;
  onChange: (value: AppTheme) => void;
}

/** Chooses which of the app's themes the screenshots show. */
const AppThemeSwitch = ({ value, onChange }: Props) => (
  <Box role="group" aria-label="Screenshot theme" sx={styles.group}>
    {OPTIONS.map((option) => (
      <Box
        key={option.value}
        component="button"
        type="button"
        aria-pressed={option.value === value}
        onClick={() => onChange(option.value)}
        sx={styles.option}
      >
        {option.label}
      </Box>
    ))}
  </Box>
);

export default AppThemeSwitch;
