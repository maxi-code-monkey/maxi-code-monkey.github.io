import React from 'react';
import { Box } from '@mui/material';

import { groupStack } from '../../constants/tech-groups';
import Pill from '../Pill';

import { styles } from './styles';

interface Props {
  stack: string[];
}

/** Technologies in labelled groups. */
const TechStack = ({ stack }: Props) => (
  <Box component="dl" sx={styles.stack}>
    {groupStack(stack).map(({ label, items }) => (
      <Box key={label}>
        <Box component="dt" sx={styles.label}>
          {label}
        </Box>
        <Box component="dd" sx={styles.items}>
          {items.map((tech) => (
            <Pill label={tech} key={tech} />
          ))}
        </Box>
      </Box>
    ))}
  </Box>
);

export default TechStack;
