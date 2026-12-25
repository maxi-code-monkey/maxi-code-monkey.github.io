import React from 'react';

import { APP_THEME_LABELS } from '../../constants/personal-projects';
import type { AppTheme } from '../../modules/PersonalProjects/types';
import OptionSwitch from '../OptionSwitch';

interface Props {
  value: AppTheme;
  onChange: (value: AppTheme) => void;
}

/** Chooses which of the app's themes the screenshots show. */
const AppThemeSwitch = ({ value, onChange }: Props) => (
  <OptionSwitch
    label="Screenshot theme"
    options={APP_THEME_LABELS}
    value={value}
    onChange={onChange}
  />
);

export default AppThemeSwitch;
