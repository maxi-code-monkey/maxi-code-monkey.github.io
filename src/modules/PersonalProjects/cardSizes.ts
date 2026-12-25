import type { CardSize } from '../../components/ProjectCard/types';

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
