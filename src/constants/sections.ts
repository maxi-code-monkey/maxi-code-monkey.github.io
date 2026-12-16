import React from 'react';

import About from '../modules/About';
import Contact from '../modules/Contact';
import WorkExperience from '../modules/Experience';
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
  /** Wrapper class on the section's container, used as a styling hook. */
  className?: string;
  /** Sections inside the scroll-to-top region (must be adjacent). */
  scrollToTop?: boolean;
}

/**
 * Ordered right-column sections. Displayed numbers (01, 02, ...) come from
 * position in this list, so reordering or adding one is a one-place change.
 */
export const sections: SectionDeclaration[] = [
  { id: 'about', title: 'About Me', Component: About, className: 'about-container' },
  { id: 'work-referrals', title: 'Work Referrals', Component: Referrals },
  { id: 'work-experience', title: 'Work Experience', Component: WorkExperience, scrollToTop: true },
  { id: 'contact', title: 'And now what', Component: Contact, scrollToTop: true },
];

export const sectionNumber = (index: number) =>
  `${String(index + 1).padStart(2, '0')}.`;
