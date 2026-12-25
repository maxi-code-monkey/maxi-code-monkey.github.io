import { THEME_STORAGE_KEY, ThemeMode } from '../constants/theme';

// Only `AppContext` uses these. Everything else goes through `useThemeMode`.

/** Dark, the designed look, unless the visitor chose light before. */
export const readSavedMode = (): ThemeMode => {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

export const saveMode = (mode: ThemeMode) => {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Storage is blocked or full: the choice lasts for this visit only.
  }
};

/** Scrollbars, the area around the page and the phone browser's own bar. */
export const applyToDocument = (mode: ThemeMode, pageColor: string) => {
  const { style } = document.documentElement;
  style.colorScheme = mode;
  style.backgroundColor = pageColor;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pageColor);
};

/** Makes the next change of colours instant: no hover or open transition fades from the old theme. */
export const skipTransitions = () => {
  const still = document.createElement('style');
  still.textContent = '*, *::before, *::after { transition: none !important; }';
  document.head.append(still);
  requestAnimationFrame(() => requestAnimationFrame(() => still.remove()));
};
