import React from 'react';
import { Box, Typography } from '@mui/material';
import BodyButton from '../../components/BodyButton';
import type { SectionProps } from '../../constants/sections';
import SectionTitle from '../../components/SectionTitle';
import { profile } from '../../constants/profile';
import { mailto } from '../../utils/profile';
import { styles } from './styles';

const Contact = ({ id, number, title, isLast }: SectionProps) => (
  <Box sx={styles.sectionContainer} id={id}>
    <SectionTitle number={number} name={title} isLast={isLast} />
    <Typography sx={styles.message} variant="body1">
      I´m always looking to hear about new opportunities and challenges, so, my inbox is always open.
    </Typography>
    <Typography sx={styles.message} variant="body1">
      Whether you have a question, you want to say hi, you have any feedback or comments, reach out and I´ll do my best to answer back.
    </Typography>
    <BodyButton text="Say Hello!" href={mailto(profile.emails.live)} />
  </Box>
);

export default Contact;