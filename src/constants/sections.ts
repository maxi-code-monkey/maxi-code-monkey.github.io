import React from 'react';
import type { SvgIconComponent } from '@mui/icons-material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';

import About from '../modules/About';
import Contact from '../modules/Contact';
import WorkExperience from '../modules/Experience';
import PersonalProjects from '../modules/PersonalProjects';
import Referrals from '../modules/Referrals';

export interface SectionProps {
  id: string;
  number: string;
  title: string;
}

export interface SectionDeclaration {
  /** Anchor id rendered on the section wrapper. */
  id: string;
  title: string;
  Component: React.ComponentType<SectionProps>;
  /** Shown with the title in the section links. */
  Icon: SvgIconComponent;
  /** Wrapper class on the section's container, used as a styling hook. */
  className?: string;
}

/**
 * Ordered page sections. Displayed numbers (01, 02, ...) come from
 * position in this list, so reordering or adding one is a one-place change.
 */
export const sections: SectionDeclaration[] = [
  { id: 'about', title: 'About Me', Component: About, Icon: PersonOutlineIcon, className: 'about-container' },
  { id: 'work-referrals', title: 'Work Referrals', Component: Referrals, Icon: FormatQuoteIcon },
  { id: 'work-experience', title: 'Work Experience', Component: WorkExperience, Icon: WorkOutlineIcon },
  { id: 'personal-projects', title: 'Personal Projects', Component: PersonalProjects, Icon: RocketLaunchOutlinedIcon },
  { id: 'contact', title: 'And now what', Component: Contact, Icon: ForumOutlinedIcon },
];

export const sectionNumber = (index: number) =>
  `${String(index + 1).padStart(2, '0')}.`;
