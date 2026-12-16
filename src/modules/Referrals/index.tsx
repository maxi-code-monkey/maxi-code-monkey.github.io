import React from 'react';
import { Box } from '@mui/material';

import type { SectionProps } from '../../constants/sections';
import SectionTitle from '../../components/SectionTitle';
import QuoteList from '../../components/Quotes';
import { ReferralQuotes } from '../../constants/quotes';

import { styles } from './styles';

const Referrals = ({ id, number, title }: SectionProps) => {
  return (
    <Box sx={styles.sectionContainer} id={id}>
      <SectionTitle number={number} name={title} />
      <QuoteList quotes={ReferralQuotes} />
    </Box>
  );
}

export default Referrals;
