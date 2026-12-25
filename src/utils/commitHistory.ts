import { BRANCH_X } from '../constants/layout';

/** Decorative text for CSS `content`. The empty alternative keeps it from screen readers. */
export const decorativeText = (text: string) => `${JSON.stringify(text)} / ""`;

/**
 * A commit on the branch line, for a `::before`. It has no `top`, so it stays level with its
 * element, and its side comes from the sections' content, which has to be its nearest positioned
 * ancestor. Don't move an element that has one (`transform`, `position`): it would leave the line.
 */
export const commit = (size: string, border: string, fill = border) => ({
  content: '""',
  position: 'absolute',
  zIndex: 1,
  left: `calc(${BRANCH_X} - ${size} / 2)`,
  width: size,
  height: size,
  borderRadius: '50%',
  border: `3px solid ${border}`,
  backgroundColor: fill,
  pointerEvents: 'none',
  '@media print': { display: 'none' },
} as const);
