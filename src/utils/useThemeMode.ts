import { useContext } from 'react';

import { ThemeModeContext } from '../context/ThemeModeContext';

/** The site's theme and the way to change it. For colours, ask the theme for a role instead. */
export const useThemeMode = () => useContext(ThemeModeContext);
