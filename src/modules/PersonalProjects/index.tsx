import React from 'react';
import { Box } from '@mui/material';

import ProjectCard from '../../components/ProjectCard';
import ProjectPoster from '../../components/ProjectPoster';
import SectionTitle from '../../components/SectionTitle';
import { personalProjects } from '../../constants/personal-projects';
import type { SectionProps } from '../../constants/sections';
import { cardSizes } from '../../utils/personalProjects';

import { styles } from './styles';
import type { PersonalProject } from './types';

interface Props extends SectionProps {
  /** In order of importance. */
  projects?: PersonalProject[];
}

/** A poster for a project on its own, and a mosaic of cards for several. */
const PersonalProjects = ({ id, number, title, isLast, projects = personalProjects }: Props) => {
  const isMosaic = projects.length > 1;
  const sizes = isMosaic ? cardSizes(projects.length) : [];

  return (
    <Box sx={styles.sectionContainer} id={id}>
      <SectionTitle number={number} name={title} isLast={isLast} />
      {isMosaic ? (
        <Box sx={styles.mosaic}>
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} size={sizes[i]} />
          ))}
        </Box>
      ) : (
        <Box sx={styles.poster}>
          {projects.map((project) => (
            <ProjectPoster key={project.name} project={project} />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default PersonalProjects;
