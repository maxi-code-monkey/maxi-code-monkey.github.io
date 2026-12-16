import React from "react";
import { Box } from "@mui/material";

import MainInfo from "../../modules/MainInfo";

import ScrollToTop from "../../components/ScrollToTop";
import {
  SectionDeclaration,
  sectionNumber,
  sections as defaultSections,
} from "../../constants/sections";

import { styles } from './styles';

interface Props {
  sections?: SectionDeclaration[];
}

const TwoColumns = ({ sections = defaultSections }: Props) => {
  const rendered = sections.map((section, index) => {
    const { id, title, Component, className } = section;
    const element = (
      <Component key={id} id={id} number={sectionNumber(index)} title={title} />
    );
    return className ? (
      <Box key={id} className={className}>
        {element}
      </Box>
    ) : (
      element
    );
  });

  // Adjacent scrollToTop sections share one ScrollToTop region.
  const children: React.ReactNode[] = [];
  let run: React.ReactNode[] = [];
  const flush = () => {
    if (run.length) {
      children.push(<ScrollToTop key={`scroll-${children.length}`}>{run}</ScrollToTop>);
      run = [];
    }
  };
  sections.forEach((section, index) => {
    if (section.scrollToTop) {
      run.push(rendered[index]);
    } else {
      flush();
      children.push(rendered[index]);
    }
  });
  flush();

  return (
    <Box className='two-columns-container' sx={styles.twoColumnsContainer}>
      <Box className='left-column' sx={styles.leftColumn}>
        <MainInfo />
      </Box>
      <Box className='right-column' sx={styles.rightColumn} component={'div'}>
        {children}
      </Box>
    </Box>
  )
}

export default TwoColumns;
