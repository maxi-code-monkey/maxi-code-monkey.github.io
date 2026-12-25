import React from 'react';
import { Box } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';

import { styles } from './styles';

const Spinner = () => (
  <Box sx={styles.container}>
    <CircularProgress />
  </Box>
);

export default Spinner;
