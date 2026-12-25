import React from 'react';
import { Box, Typography } from '@mui/material';
import { styles } from './styles';

interface Props {
  number: string;
  name: string;
  /** The latest commit of the page. */
  isLast?: boolean;
};

const SectionTitle = ({
  number,
  name,
  isLast = false,
}: Props) => {
  return (
    <Box sx={styles.container}>
      <Typography variant="body1" sx={styles.number}>
        {number}
      </Typography>
      {/* Following a section link looks this up by class, scrolls to it and moves focus here. */}
      <Typography className="section-title" tabIndex={-1} sx={styles.name} variant="h2">
        {name}
      </Typography>
      {isLast && (
        <Box component="span" aria-hidden="true" sx={styles.head}>
          HEAD
        </Box>
      )}
    </Box>
  );
};

export default SectionTitle;