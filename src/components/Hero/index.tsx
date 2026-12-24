import React from 'react';
import { Box, Typography } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DownloadIcon from '@mui/icons-material/Download';

import Pdf from '../../assets/pdf/Maximiliano_Gomez.pdf';
import { firstName, profile } from '../../constants/profile';
import { startAt } from '../../utils/animations';
import BodyButton from '../BodyButton';
import LaunchIllustration from '../LaunchIllustration';
import { STAGES } from '../LaunchIllustration/stages';
import { styles } from './styles';

const WORD_STEP = 0.05;
// Lets a word settle before it changes colour.
const HIGHLIGHT_DELAY = 0.3;

// A part with a stage is highlighted when that stage of the illustration starts.
const headline: { text: string; stage?: keyof typeof STAGES }[] = [
  { text: `Hi, I'm ${firstName}. I build web apps from` },
  { text: 'idea', stage: 'Idea' },
  { text: 'to' },
  { text: 'launch.', stage: 'Launch' },
];
const words = headline.flatMap(({ text, stage }) =>
  text.split(' ').map((word) => ({ word, stage }))
);

const Hero = () => (
  <Box sx={styles.container}>
    <Box>
      {/* The spaces between the words are real, so it reads as one sentence. */}
      <Typography sx={styles.headline}>
        {words.map(({ word, stage }, index) => (
          <React.Fragment key={`${index}-${word}`}>
            {index > 0 && ' '}
            <Box
              component="span"
              sx={stage ? styles.highlightedWord : styles.word}
              style={stage ? startAt(STAGES[stage] + HIGHLIGHT_DELAY) : undefined}
            >
              <Box component="span" sx={styles.risingWord} style={startAt(index * WORD_STEP)}>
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
