import React from 'react';
import { Box, Typography, Avatar, Link } from '@mui/material';

import ProfilePic from '../../assets/img/profile_pic.jpeg';
import { ReactComponent as GitHubIcon } from '../../assets/svg/github-40.svg';
import { ReactComponent as LinkedinIcon } from '../../assets/svg/linkedin-40.svg';
import { ReactComponent as OutlookIcon } from '../../assets/svg/outlook-40.svg';
import { ReactComponent as GmailIcon } from '../../assets/svg/gmail-40.svg';

import { profile, mailto } from '../../constants/profile';
import { styles } from './styles';

interface Props {
  /** Shrinks the header to a slim bar. Only has an effect below `md`, where it sits above the sections. */
  compact?: boolean;
}

const MainInfo = ({ compact = false }: Props) => {
  return (
    <Box className={`main-info-container${compact ? ' compact' : ''}`} sx={styles.sectionContainer}>
      <Box className='img-container' sx={styles.avatarContainer}>
        <Avatar sx={styles.avatar} src={ProfilePic} alt='' />
      </Box>
      <Box sx={styles.contentContainer} className='content-container'>
        <Box className='text-container' sx={styles.textContainer}>
          <Typography className='name' variant='h2' sx={styles.name}>
            {profile.name}
          </Typography>
          <Typography className='work-title' variant='h3' sx={styles.workTitle}>
            {profile.roleTitle}
          </Typography>
          <Typography className='description' variant='body1' sx={styles.description}>
            I love to build all kind of new and exciting things.
          </Typography>
        </Box>
        <Box className='links-container' sx={styles.linksContainer}>
          <Box className='gh-link' sx={styles.link}>
            <Link target="_blank" aria-label="GitHub" href={profile.links.github} underline="none">
              <GitHubIcon />
            </Link>
          </Box>
          <Box className='lkn-link' sx={styles.link}>
            <Link target="_blank" aria-label="LinkedIn" href={profile.links.linkedin} underline="none">
              <LinkedinIcon />
            </Link>
          </Box>
          <Box className='outlook-link' sx={styles.link}>
            <Link target="_blank" aria-label="Email (Outlook)" href={mailto(profile.emails.live)} underline="none">
              <OutlookIcon/>
            </Link>
          </Box>
          <Box className='gmail-link' sx={styles.link}>
            <Link target="_blank" aria-label="Email (Gmail)" href={mailto(profile.emails.gmail)} underline="none">
              <GmailIcon />
            </Link>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default MainInfo;