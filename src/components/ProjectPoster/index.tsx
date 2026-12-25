import React, { useId } from 'react';
import { Box, Typography } from '@mui/material';

import { hasTwoLooks } from '../../constants/personal-projects';
import type { PersonalProject } from '../../modules/PersonalProjects/types';
import { useCaseStudy } from '../../utils/useCaseStudy';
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
  const { appTheme, setAppTheme, openCaseStudy, caseStudyProps } = useCaseStudy();

  return (
    <Box component="article" aria-labelledby={nameId} sx={styles.poster}>
      <Box sx={styles.screenshot}>
        <Screenshot screen={screens[posterScreen]} appTheme={appTheme} isLazy />
      </Box>
      <Box sx={styles.nameRow}>
        <Typography id={nameId} component="h3" variant="inherit" sx={styles.name}>
          {name}
        </Typography>
        {hasTwoLooks(project) && (
          <Box sx={styles.themeSwitch}>
            <AppThemeSwitch value={appTheme} onChange={setAppTheme} />
          </Box>
        )}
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
          onClick={openCaseStudy}
        />
        <NewTabLink text={`Visit ${name}`} href={url} />
      </Box>
      <CaseStudy project={project} {...caseStudyProps} />
    </Box>
  );
};

export default ProjectPoster;
