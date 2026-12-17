import React, { useState } from "react";

import { Box } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CircleIcon from '@mui/icons-material/Circle';

import { QuoteListProps } from "./types";
import Quote from "./Quote";
import { styles } from "./styles";

const QuoteList = ({
  quotes
}: QuoteListProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const count = quotes.length;
  const current = Math.min(selectedIndex, Math.max(count - 1, 0));
  const selectPrevIndex = () => setSelectedIndex((current - 1 + count) % count);
  const selectNextIndex = () => setSelectedIndex((current + 1) % count);

  const quote = quotes[current];

  return (
    <Box id='quotes-list-container' sx={styles.quotesListContainer}>
      {quote && (
        <Box className='visible-quote' sx={styles.selectedQuote}>
          <Quote {...quote} />
        </Box>
      )}
      {count > 1 && (
        <>
          <Box sx={styles.buttonsContainer}>
            <Box role='button' tabIndex={0} aria-label='Previous quote' onClick={selectPrevIndex}>
              <ArrowBackIcon />
            </Box>
            <Box role='button' tabIndex={0} aria-label='Next quote' onClick={selectNextIndex}>
              <ArrowForwardIcon />
            </Box>
          </Box>
          <Box sx={styles.bulletsContainer}>
            {quotes.map((q, index) => (
              <Box
                key={`${q.name}-${index}`}
                role='button'
                tabIndex={0}
                aria-label={`Show quote ${index + 1}`}
                sx={styles.bullet}
                className={index === current ? 'selected' : ''}
                onClick={() => setSelectedIndex(index)}
              >
                <CircleIcon sx={{ height: 12 }} />
              </Box>
            ))}
          </Box>
        </>
      )}
    </Box>
  );
}

export default QuoteList;
