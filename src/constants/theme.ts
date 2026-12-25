export type ThemeMode = 'dark' | 'light';

/** The theme the switch changes to, from each one. */
export const OTHER_MODE: Record<ThemeMode, ThemeMode> = { dark: 'light', light: 'dark' };

// The script in `public/index.html` repeats this key and the two `background.default` colours,
// to paint the page before the app loads. Change them together.
export const THEME_STORAGE_KEY = 'portfolio-theme';

/**
 * The same colour roles for both themes. Text needs a contrast of at least 4.5:1 on every
 * background it's used on, including a tint of its own colour.
 */
export const PALETTES = {
  dark: {
    primary: { main: '#ff9270', contrastText: '#17161e' },
    secondary: {
      main: '#ff9270',
      light: '#ffb59d', // Hover of the filled button
      dark: '#23222d', // Surfaces, as the open card
      contrastText: '#17161e',
    },
    background: { default: '#17161e', paper: '#23222d' },
    text: {
      primary: '#f2f0f7', // Titles
      secondary: '#b5b2c3', // Body text, icons and dates
      disabled: '#ff9270', // The accent: links, focus and the branch
    },
    success: { main: '#74dd92' }, // Added
    error: { main: '#ff9a9a' }, // Removed
    info: { main: '#c3a6ff' }, // Commits of closed Work Experience cards
  },
  light: {
    primary: { main: '#b83a14', contrastText: '#ffffff' },
    secondary: {
      main: '#b83a14',
      light: '#8f2b0c',
      dark: '#ffffff',
      contrastText: '#ffffff',
    },
    background: { default: '#f3f3f8', paper: '#ffffff' },
    text: {
      primary: '#1c1b26',
      secondary: '#555366',
      disabled: '#b83a14',
    },
    success: { main: '#17692f' },
    error: { main: '#b3201f' },
    info: { main: '#6a3fc4' },
  },
};
