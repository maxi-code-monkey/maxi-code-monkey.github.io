import React, { useId } from 'react';
import { Box, SxProps, Theme, Typography } from '@mui/material';

import { hasTwoLooks } from '../../constants/personal-projects';
import type { PersonalProject } from '../../modules/PersonalProjects/types';
import { useCaseStudy } from '../../utils/useCaseStudy';
import AppThemeSwitch from '../AppThemeSwitch';
import CaseStudy from '../CaseStudy';
import NewTabLink from '../NewTabLink';
import Screenshot from '../Screenshot';

import { sizeStyles, styles } from './styles';
import type { CardSize } from './types';

interface Props {
  project: PersonalProject;
  size: CardSize;
}

/** One project among several: its screenshot fills the card, and all of it opens the case study. */
const ProjectCard = ({ project, size }: Props) => {
  const { name, tagline, summary, url, screens, posterScreen, posterFocus = 'top' } = project;
  const nameId = useId();
  const { appTheme, setAppTheme, openCaseStudy, caseStudyProps } = useCaseStudy();
  const isLarge = size === 'large';

  return (
    <Box
      component="article"
      aria-labelledby={nameId}
      sx={[styles.card, sizeStyles[size]] as SxProps<Theme>}
      style={{ '--poster-focus': posterFocus } as React.CSSProperties}
    >
      <Screenshot screen={screens[posterScreen]} appTheme={appTheme} isLazy sx={styles.image} />
      <Box className="content" sx={styles.content}>
        <Typography id={nameId} component="h3" variant="inherit" className="name" sx={styles.name}>
          <Box
            component="button"
            type="button"
            aria-haspopup="dialog"
            onClick={openCaseStudy}
            sx={styles.open}
          >
            {name}
          </Box>
        </Typography>
        <Typography variant="body1" sx={styles.text}>
          {isLarge ? summary : tagline}
        </Typography>
        <Box sx={styles.link}>
          <NewTabLink
            text={size === 'small' ? 'Visit' : `Visit ${name}`}
            label={`Visit ${name}`}
            href={url}
          />
        </Box>
      </Box>
      {isLarge && hasTwoLooks(project) && (
        <Box sx={styles.themeSwitch}>
          <AppThemeSwitch value={appTheme} onChange={setAppTheme} />
        </Box>
      )}
      <CaseStudy project={project} {...caseStudyProps} />
    </Box>
  );
};

export default ProjectCard;
