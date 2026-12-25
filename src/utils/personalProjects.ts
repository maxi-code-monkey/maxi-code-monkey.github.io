import { alpha, Theme } from '@mui/material';

import type { CardSize } from '../components/ProjectCard/types';
import type { PersonalProject, ProjectScreen } from '../modules/PersonalProjects/types';

/** The look of a project's screen. Screenshots and videos share it, so one can take the other's place. */
export const screenFrame = (theme: Theme) => ({
  display: 'block',
  width: '100%',
  aspectRatio: '1280 / 800',
  objectFit: 'cover',
  objectPosition: 'top',
  borderRadius: '0.75rem',
  border: `1px solid ${alpha(theme.palette.text.secondary, 0.35)}`,
  backgroundColor: theme.palette.secondary.dark,
  // The alternative text, while there is no image.
  color: theme.palette.text.primary,
});

/** Whether there is a Night or Day choice to offer. */
export const hasTwoLooks = ({ screens }: PersonalProject) =>
  screens.some(({ image }: ProjectScreen) => image === undefined);

/**
 * The size of each card, for two projects or more, so that the grid has no gaps on four columns
 * nor on two. The first is always the largest.
 */
export const cardSizes = (count: number): CardSize[] => {
  if (count === 2) return ['large', 'large'];
  if (count === 3) return ['large', 'wide', 'wide'];

  const rest = Array.from({ length: count - 4 }, (_, i): CardSize => {
    const isUnpaired = i % 2 === 0 && i === count - 5;
    return isUnpaired ? 'full' : 'wide';
  });
  return ['large', 'wide', 'small', 'small', ...rest];
};
