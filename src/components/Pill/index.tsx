import React from "react"
import { Box, Typography } from "@mui/material"

import { styles } from "./styles";

interface Props {
  label: string;
}

const Pill = ({ label }: Props) => (
  <Box className='pill' sx={styles.pill}>
    <Typography sx={styles.label} className="pill-label" variant="body1">
      {label}
    </Typography>
  </Box>
);

export default Pill;
