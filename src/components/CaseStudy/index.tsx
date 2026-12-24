import React, { useEffect, useId, useRef } from 'react';
import { Box, Dialog, Typography, useMediaQuery } from '@mui/material';

import type { AppTheme, PersonalProject } from '../../constants/personal-projects';
import AppThemeSwitch from '../AppThemeSwitch';
import BodyButton from '../BodyButton';
import NewTabLink from '../NewTabLink';
import Screenshot from '../Screenshot';
import TechStack from '../TechStack';

import { styles } from './styles';

interface ContentProps {
  project: PersonalProject;
  titleId: string;
  onClose: () => void;
  appTheme: AppTheme;
  onAppThemeChange: (value: AppTheme) => void;
}

interface Props extends Omit<ContentProps, 'titleId'> {
  isOpen: boolean;
}

const Content = ({ project, titleId, onClose, appTheme, onAppThemeChange }: ContentProps) => {
  const { name, year, url, sourceUrl, summary, usage, stack, screens, decisions, built, Diagram } =
    project;
  const barRef = useRef<HTMLDivElement>(null);

  // The dialog itself, so that its name is announced and the arrow keys scroll it. Left alone,
  // MUI focuses the element around it, which does neither.
  useEffect(() => {
    barRef.current?.closest<HTMLElement>('[role="dialog"]')?.focus();
  }, []);

  return (
    <>
      <Box ref={barRef} sx={styles.bar}>
        <Box sx={styles.links}>
          <NewTabLink text={`Visit ${name}`} href={url} />
          {sourceUrl && <NewTabLink text="Source" href={sourceUrl} />}
        </Box>
        <BodyButton text="Close" size="MEDIUM" onClick={onClose} />
      </Box>
      <Box sx={styles.content}>
        <Box sx={styles.heading}>
          <Typography id={titleId} component="h2" variant="inherit" sx={styles.name}>
            {name}
          </Typography>
          <Typography variant="body1" sx={styles.year}>
            {year}
          </Typography>
        </Box>
        <Box sx={styles.introduction}>
          <div>
            <Typography variant="body1" sx={styles.summary}>
              {summary}
            </Typography>
            {usage && (
              <Typography variant="body1" sx={styles.usage}>
                {usage}
              </Typography>
            )}
          </div>
          <TechStack stack={stack} />
        </Box>
        <Box sx={styles.themeSwitch}>
          <AppThemeSwitch value={appTheme} onChange={onAppThemeChange} />
        </Box>
        <Box sx={styles.screens}>
          {screens.map((screen) => (
            <Box key={screen.label} component="figure" sx={styles.screen}>
              <Screenshot screen={screen} appTheme={appTheme} />
              <Box component="figcaption" sx={styles.caption}>
                {screen.label}
              </Box>
            </Box>
          ))}
        </Box>
        <Box sx={styles.architecture}>
          <Box sx={styles.decisions}>
            {decisions.map(({ title, text }) => (
              <div key={title}>
                <Typography component="h3" variant="inherit" sx={styles.subtitle}>
                  {title}
                </Typography>
                <Typography variant="body1" sx={styles.text}>
                  {text}
                </Typography>
              </div>
            ))}
          </Box>
          {Diagram && <Diagram />}
        </Box>
        <Typography component="h3" variant="inherit" sx={styles.subtitle}>
          How I built it
        </Typography>
        <Typography variant="body1" sx={styles.text}>
          {built}
        </Typography>
      </Box>
    </>
  );
};

/** The whole story of a project, over the full screen. */
const CaseStudy = ({ isOpen, onClose, ...content }: Props) => {
  const titleId = useId();
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true });

  return (
    <Dialog
      fullScreen
      open={isOpen}
      onClose={onClose}
      aria-labelledby={titleId}
      // The page scrolls inside its own container, never the window.
      disableScrollLock
      transitionDuration={reducedMotion ? 0 : undefined}
      PaperProps={{ tabIndex: -1, 'aria-modal': true, sx: styles.paper }}
      sx={styles.dialog}
    >
      <Content {...content} titleId={titleId} onClose={onClose} />
    </Dialog>
  );
};

export default CaseStudy;
