import { createContext } from 'react';

import type { ThemeMode } from '../constants/theme';

export interface ThemeModeState {
  /** The visitor's choice. */
  mode: ThemeMode;
  toggleMode: () => void;
}

export const ThemeModeContext = createContext<ThemeModeState>({
  mode: 'dark',
  toggleMode: () => undefined,
});
