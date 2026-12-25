import React, { useState } from 'react';
import { Box } from '@mui/material';

import type { SectionProps } from '../../constants/sections';
import SectionTitle from '../../components/SectionTitle';
import { WorkExperiences } from '../../constants/work-experiences';
import ExperienceCard from '../../components/ExperienceCard';

import { styles } from './styles';

const WorkExperience = ({ id, number, title, isLast }: SectionProps) => {
  // One role open at a time; null when all are closed, which is how the section starts.
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Box sx={styles.sectionContainer} id={id}>
      <SectionTitle number={number} name={title} isLast={isLast} />
      <Box className='text-container' sx={styles.experienceContainer}>
        {WorkExperiences.map((experience, index) => (
          <ExperienceCard
            key={`${experience.employer}-${experience.fromYear}-${experience.position}`}
            {...experience}
            index={index}
            isOpen={index === openIndex}
            onToggle={() => setOpenIndex(index === openIndex ? null : index)}
          />
        ))}
      </Box>
    </Box>
  );
}

export default WorkExperience;
