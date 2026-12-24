import React from 'react';
import { Box } from '@mui/material';

import ProjectPoster from '../../components/ProjectPoster';
import SectionTitle from '../../components/SectionTitle';
import { personalProjects } from '../../constants/personal-projects';
import type { SectionProps } from '../../constants/sections';

import { styles } from './styles';

const PersonalProjects = ({ id, number, title }: SectionProps) => (
  <Box sx={styles.sectionContainer} id={id}>
    <SectionTitle number={number} name={title} />
    <Box sx={styles.projects}>
      {personalProjects.map((project) => (
        <ProjectPoster key={project.name} project={project} />
      ))}
    </Box>
  </Box>
);

export default PersonalProjects;
