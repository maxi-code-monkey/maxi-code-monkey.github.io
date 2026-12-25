import React, { useState } from 'react';

import type { AppTheme } from '../modules/PersonalProjects/types';

import { useBackToClose } from './useBackToClose';

/**
 * What a project does in the page, whatever it looks like there: it opens its case study, and
 * shares one Night or Day choice with it.
 */
export const useCaseStudy = () => {
  const [appTheme, setAppTheme] = useState<AppTheme>('night');
  const [isOpen, open, onClose] = useBackToClose();

  const openCaseStudy = (event: React.MouseEvent<HTMLButtonElement>) => {
    // Safari doesn't focus a clicked button, and closing returns focus to whatever had it.
    event.currentTarget.focus();
    open();
  };

  return {
    appTheme,
    setAppTheme,
    openCaseStudy,
    /** For the project's `CaseStudy`. */
    caseStudyProps: { isOpen, onClose, appTheme, onAppThemeChange: setAppTheme },
  };
};
