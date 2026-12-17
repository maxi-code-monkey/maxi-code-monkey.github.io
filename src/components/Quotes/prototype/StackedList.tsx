// Variant B: every referral visible at once, editorial stack with a left rule. No interaction.
import React from 'react';
import { Avatar, Box, Link, Typography } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

import { QuoteListProps } from '../types';

const StackedList = ({ quotes }: QuoteListProps) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: '3rem', width: '100%' }}>
    {quotes.map((q, i) => (
      <Box
        key={`${q.name}-${i}`}
        sx={(theme) => ({
          display: 'flex', gap: '1.5rem', pl: '1.5rem',
          borderLeft: `2px solid ${theme.palette.text.disabled}`,
        })}
      >
        <Avatar src={q.image} sx={{ width: 72, height: 72, flexShrink: 0 }} />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link href={q.linkedinProfileUrl} target="_blank" sx={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Typography variant="h2" sx={(t) => ({ color: t.palette.text.disabled, fontSize: '1.4rem' })}>{q.name}</Typography>
              <LinkedInIcon fontSize="small" />
            </Link>
            <Typography variant="body2" sx={(t) => ({ color: t.palette.text.secondary })}>{q.position}</Typography>
          </Box>
          {q.quote.map((p, j) => (
            <Typography key={j} variant="body1" sx={(t) => ({ color: t.palette.text.primary })}>{p}</Typography>
          ))}
        </Box>
      </Box>
    ))}
  </Box>
);

export default StackedList;
