import { createTheme } from "@mui/material/styles";

import { FONT_DISPLAY, FONT_TEXT } from "../constants/fonts";
import { PALETTES, ThemeMode } from "../constants/theme";

export const getTheme = (mode: ThemeMode) => {
  const theme = createTheme({
    palette: { mode, ...PALETTES[mode] },
    typography: { fontFamily: FONT_TEXT },
    transitions: {
      duration: {
        shortest: 150,
        shorter: 200,
        short: 250,
        // most basic recommended timing
        standard: 300,
        // this is to be used in complex animations
        complex: 375,
        // recommended when something is entering screen
        enteringScreen: 225,
        // recommended when something is leaving screen
        leavingScreen: 195,
      },
      easing: {
        // This is the most common easing curve.
        easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
        // Objects enter the screen at full velocity from off-screen and
        // slowly decelerate to a resting point.
        easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
        // Objects leave the screen at full velocity. They do not decelerate when off-screen.
        easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
        // The sharp curve is used by objects that may return to the screen at any time.
        sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
      },
    },
  });

  // These replace MUI's own entries, with the family too.
  theme.typography.h1 = {
    fontFamily: FONT_DISPLAY,
    fontSize: "3rem",
    lineHeight: "3rem",
    "@media (min-width:600px)": {
      fontSize: "4.25rem",
      lineHeight: "4.25rem",
    },
    "@media (min-width:1200px)": {
      fontSize: "6rem",
      lineHeight: "6rem",
    },
  };

  theme.typography.h2 = {
    fontFamily: FONT_DISPLAY,
    fontSize: "2rem",
    lineHeight: "2rem",
    fontWeight: "normal",
    "@media (min-width:600px)": {
      fontSize: "2.25rem",
      lineHeight: "2.25rem",
    },
    "@media (min-width:1200px)": {
      fontSize: "2.5rem",
      lineHeight: "2.5rem",
    },
  };

  theme.typography.h3 = {
    fontFamily: FONT_TEXT,
    fontSize: "1.5rem",
    lineHeight: "1.5rem",
    fontWeight: "normal",
    paddingBottom: "10px",
    "@media (min-width:600px)": {
      fontSize: "1.75rem",
      lineHeight: "1.75rem",
    },
  };

  theme.typography.body1 = {
    fontFamily: FONT_TEXT,
    fontSize: "1.125rem",
    lineHeight: 1.5,
  };

  return theme;
};
