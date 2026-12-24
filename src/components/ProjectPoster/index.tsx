import React, { useId, useState } from 'react';
import { Box, Typography } from '@mui/material';

import type { AppTheme, PersonalProject } from '../../constants/personal-projects';
import { useBackToClose } from '../../utils/useBackToClose';
import AppThemeSwitch from '../AppThemeSwitch';
import BodyButton from '../BodyButton';
import CaseStudy from '../CaseStudy';
import NewTabLink from '../NewTabLink';
import Screenshot from '../Screenshot';

import { styles } from './styles';

interface Props {
  project: PersonalProject;
}

/** A project at a glance: one screenshot, its name, a summary and where to go next. */
const ProjectPoster = ({ project }: Props) => {
  const { name, summary, url, screens, posterScreen } = project;
  const nameId = useId();
  const [appTheme, setAppTheme] = useState<AppTheme>('night');
  const [isOpen, open, close] = useBackToClose();

  const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    // Safari doesn't focus a clicked button, and closing returns focus to whatever had it.
    event.currentTarget.focus();
    open();
  };

  return (
    <Box component="article" aria-labelledby={nameId} sx={styles.poster}>
      <Box sx={styles.screenshot}>
        <Screenshot screen={screens[posterScreen]} appTheme={appTheme} />
      </Box>
      <Box sx={styles.nameRow}>
        <Typography id={nameId} component="h3" variant="inherit" sx={styles.name}>
          {name}
        </Typography>
        <Box sx={styles.themeSwitch}>
          <AppThemeSwitch value={appTheme} onChange={setAppTheme} />
        </Box>
      </Box>
      <Typography variant="body1" sx={styles.summary}>
        {summary}
      </Typography>
      <Box sx={styles.actions}>
        <BodyButton
          text="See how it's built"
          ariaDescribedBy={nameId}
          buttonVariant="contained"
          size="MEDIUM"
          onClick={handleOpen}
        />
        <NewTabLink text={`Visit ${name}`} href={url} />
      </Box>
      <CaseStudy
        project={project}
        isOpen={isOpen}
        onClose={close}
        appTheme={appTheme}
        onAppThemeChange={setAppTheme}
      />
    </Box>
  );
};

export default ProjectPoster;
