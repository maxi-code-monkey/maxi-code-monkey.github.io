import React from "react";
import { Box } from "@mui/material";

import Header from "../Header";
import SectionNav from "../SectionNav";
import {
  SectionDeclaration,
  sections as defaultSections,
} from "../../constants/sections";
import { sectionNumber } from "../../utils/sections";
import { useSectionScroll } from "../../utils/useSectionScroll";

import { styles } from './styles';

interface Props {
  sections?: SectionDeclaration[];
}

const PageLayout = ({ sections = defaultSections }: Props) => {
  const { scrollerRef, compact, currentId, goTo } = useSectionScroll(sections);

  return (
    <Box className='page-layout' sx={styles.pageLayout}>
      <Box component='header' className='page-header' sx={styles.header}>
        <Header compact={compact} />
      </Box>
      <SectionNav sections={sections} currentId={currentId} onSelect={goTo} />
      <Box component='main' ref={scrollerRef} className='page-sections' sx={styles.sections}>
        <Box sx={styles.sectionsContent}>
          {sections.map(({ id, title, Component, className }, index) => {
            const element = (
              <Component
                key={id}
                id={id}
                number={sectionNumber(index)}
                title={title}
                isLast={index === sections.length - 1}
              />
            );
            return className ? (
              <Box key={id} className={className}>
                {element}
              </Box>
            ) : (
              element
            );
          })}
        </Box>
      </Box>
    </Box>
  )
}

export default PageLayout;
