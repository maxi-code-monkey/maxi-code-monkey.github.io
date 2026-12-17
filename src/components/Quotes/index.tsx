import React, { useState } from 'react';
import { Avatar, Box, Link, Typography } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

import { QuoteListProps } from './types';
import { styles } from './styles';

const QuoteList = ({ quotes }: QuoteListProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const current = Math.min(selectedIndex, Math.max(quotes.length - 1, 0));
  const selected = quotes[current];
  if (!selected) return null;

  const [lead, ...rest] = selected.quote;

  return (
    <Box id="quotes-list-container" sx={styles.container}>
      <Box role="tablist" sx={styles.tabs}>
        {quotes.map((q, index) => (
          <Box
            key={`${q.name}-${index}`}
            role="tab"
            tabIndex={0}
            aria-label={q.name}
            aria-selected={index === current}
            sx={styles.tab}
            onClick={() => setSelectedIndex(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedIndex(index);
              }
            }}
          >
            <Avatar src={q.image} sx={styles.avatar} />
          </Box>
        ))}
      </Box>
      {lead && (
        <Typography variant="h3" component="p" sx={styles.lead}>
          {lead}
        </Typography>
      )}
      {rest.map((paragraph, index) => (
        <Typography key={`paragraph-${index}`} variant="body1" sx={styles.paragraph}>
          {paragraph}
        </Typography>
      ))}
      <Box sx={styles.footer}>
        <Link href={selected.linkedinProfileUrl} target="_blank" sx={styles.nameLink}>
          <Typography variant="h2" sx={styles.name}>
            {selected.name}
          </Typography>
          <LinkedInIcon fontSize="small" />
        </Link>
        <Typography variant="body2" sx={styles.position}>
          {selected.position}
        </Typography>
      </Box>
    </Box>
  );
};

export default QuoteList;
