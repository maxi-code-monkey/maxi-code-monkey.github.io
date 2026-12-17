// Variant C: avatar rail as the navigation, big pull-quote (first paragraph) with the rest below.
import React, { useState } from 'react';
import { Avatar, Box, Link, Theme, Typography } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

import { QuoteListProps } from '../types';

const mark = (t: Theme) => ({ display: 'inline-block', width: '1.5rem', height: '1rem', verticalAlign: 'top', color: t.palette.text.disabled, fontSize: '3rem', lineHeight: 1 });

const AvatarTabs = ({ quotes }: QuoteListProps) => {
  const [i, setI] = useState(0);
  const q = quotes[Math.min(i, quotes.length - 1)];
  if (!q) return null;
  const [lead, ...rest] = q.quote;
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%' }}>
      <Box role="tablist" sx={{ display: 'flex', gap: '1rem' }}>
        {quotes.map((x, idx) => (
          <Box
            key={`${x.name}-${idx}`}
            role="tab"
            tabIndex={0}
            aria-selected={idx === i}
            aria-label={x.name}
            onClick={() => setI(idx)}
            onKeyDown={(e) => e.key === 'Enter' && setI(idx)}
            sx={(t) => ({
              cursor: 'pointer', borderRadius: '50%', p: '3px',
              border: `2px solid ${idx === i ? t.palette.text.disabled : 'transparent'}`,
              opacity: idx === i ? 1 : 0.5, transition: 'opacity .2s',
              '&:hover': { opacity: 1 },
            })}
          >
            <Avatar src={x.image} sx={{ width: 64, height: 64 }} />
          </Box>
        ))}
      </Box>
      <Typography
        variant="h3"
        sx={(t) => ({ color: t.palette.text.primary, fontStyle: 'italic', fontWeight: 400, lineHeight: 1.35, '&::before': { content: '"“"', ...mark(t) }, '&::after': { content: '"”"', ml: '0.5rem', ...mark(t) } })}
      >
        {lead}
      </Typography>
      {rest.map((p, j) => (
        <Typography key={j} variant="body1" sx={(t) => ({ color: t.palette.text.secondary })}>{p}</Typography>
      ))}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'flex-start', sm: 'center' }, gap: { xs: '0.25rem', sm: '0.75rem' } }}>
        <Link href={q.linkedinProfileUrl} target="_blank" sx={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Typography variant="h2" sx={(t) => ({ color: t.palette.text.disabled, fontSize: '1.2rem' })}>{q.name}</Typography>
          <LinkedInIcon fontSize="small" />
        </Link>
        <Typography variant="body2" sx={(t) => ({ color: t.palette.text.secondary })}>{q.position}</Typography>
      </Box>
    </Box>
  );
};

export default AvatarTabs;
