import React from 'react';
import { Box } from '@mui/material';

import { styles } from './styles';

interface Props<Option extends string> {
  /** Names the group for assistive technology. */
  label: string;
  /** The text of each option, in the order they are shown. */
  options: Record<Option, string>;
  value: Option;
  onChange: (value: Option) => void;
}

/** A row of buttons of which one is always pressed. */
const OptionSwitch = <Option extends string>({ label, options, value, onChange }: Props<Option>) => (
  <Box role="group" aria-label={label} sx={styles.group}>
    {(Object.keys(options) as Option[]).map((option) => (
      <Box
        key={option}
        component="button"
        type="button"
        aria-pressed={option === value}
        onClick={() => onChange(option)}
        sx={styles.option}
      >
        {options[option]}
      </Box>
    ))}
  </Box>
);

export default OptionSwitch;
