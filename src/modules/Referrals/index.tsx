import React from 'react';
import { Box } from '@mui/material';

import SectionTitle from '../../components/SectionTitle';
import QuoteList from '../../components/Quotes';
import { ReferralQuotes } from '../../constants/quotes';

import { styles } from './styles';

const Referrals = () => {
  return (
    <Box sx={styles.sectionContainer} id="work-referrals">
      <SectionTitle number="02." name="Work Referrals" />
      <QuoteList quotes={ReferralQuotes} />
    </Box>
  );
}

export default Referrals;
