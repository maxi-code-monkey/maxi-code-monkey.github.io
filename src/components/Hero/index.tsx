import React from 'react';
import { Box, Typography } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DownloadIcon from '@mui/icons-material/Download';

import Pdf from '../../assets/pdf/Maximiliano_Gomez.pdf';
import { HEADLINE, HIGHLIGHT_DELAY, WORD_STEP } from '../../constants/hero';
import { STAGES } from '../../constants/launch-illustration';
import { profile } from '../../constants/profile';
import { startAt } from '../../utils/animations';
import BodyButton from '../BodyButton';
import LaunchIllustration from '../LaunchIllustration';
import { styles } from './styles';

const words = HEADLINE.flatMap(({ text, highlight }) =>
  text.split(' ').map((word) => ({ word, highlight }))
);

const Hero = () => (
  <Box sx={styles.container}>
    <Box>
      {/* The spaces between the words are real, so it reads as one sentence. */}
      <Typography sx={styles.headline}>
        {words.map(({ word, highlight }, index) => (
          <React.Fragment key={`${index}-${word}`}>
            {index > 0 && ' '}
            <Box
              component="span"
              className={highlight?.change}
              sx={highlight ? styles.highlightedWord : styles.word}
              style={highlight ? startAt(STAGES[highlight.stage] + HIGHLIGHT_DELAY) : undefined}
            >
              <Box component="span" className="rising" sx={styles.risingWord} style={startAt(index * WORD_STEP)}>
                {word}
              </Box>
            </Box>
          </React.Fragment>
        ))}
      </Typography>
      <Typography sx={styles.facts}>
        {profile.roleTitle}, writing software since {profile.careerStartYear} and working mainly with
        ReactJS since {profile.reactStartYear}.
      </Typography>
      <Box sx={styles.actions}>
        <BodyButton
          text="Schedule a meeting"
          ariaLabel="Schedule a meeting (opens in a new tab)"
          href={profile.links.calendly}
          icon={<ArrowOutwardIcon />}
          buttonVariant="contained"
          size="MEDIUM"
        />
        <BodyButton
          text="Download my resume"
          ariaLabel="Download my resume (PDF)"
          href={Pdf}
          download="Maximiliano_Gomez.pdf"
          icon={<DownloadIcon />}
          size="MEDIUM"
        />
      </Box>
    </Box>
    <LaunchIllustration />
  </Box>
);

export default Hero;
