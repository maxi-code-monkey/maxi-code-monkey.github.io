import type { AppTheme, PersonalProject } from '../../modules/PersonalProjects/types';

/** What the case study shows for each screen. */
export type Media = 'images' | 'videos';

export interface ContentProps {
  project: PersonalProject;
  titleId: string;
  onClose: () => void;
  appTheme: AppTheme;
  onAppThemeChange: (value: AppTheme) => void;
}

export interface Props extends Omit<ContentProps, 'titleId'> {
  isOpen: boolean;
}
