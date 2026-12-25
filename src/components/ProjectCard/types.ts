import type { PersonalProject } from '../../modules/PersonalProjects/types';

/** Columns × rows on a wide screen: 2×2, 4×1, 2×1 and 1×1. */
export type CardSize = 'large' | 'full' | 'wide' | 'small';

export interface Props {
  project: PersonalProject;
  size: CardSize;
}
