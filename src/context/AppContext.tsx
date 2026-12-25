import React, { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { ScopedCssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { OTHER_MODE, ThemeMode } from "../constants/theme";
import { finishAnimations } from "../utils/animations";
import { getTheme } from "../utils/theme";
import { applyToDocument, readSavedMode, saveMode, skipTransitions } from "../utils/themeMode";
import { ThemeModeContext } from "./ThemeModeContext";

interface Props {
  children: JSX.Element;
}

/** Owns the visitor's choice of theme and applies it to the page and the document. */
const AppContext = ({ children }: Props) => {
  const [mode, setMode] = useState<ThemeMode>(readSavedMode);
  const [isPrinting, setIsPrinting] = useState(false);

  // Browsers leave backgrounds out of print, and the dark theme's text can't be read on paper.
  const shownMode = isPrinting ? "light" : mode;
  const theme = useMemo(() => getTheme(shownMode), [shownMode]);
  const pageColor = theme.palette.background.default;

  useLayoutEffect(() => applyToDocument(shownMode, pageColor), [shownMode, pageColor]);

  useEffect(() => {
    // The browser takes the page as it is when the event ends, so the change can't wait.
    const setPrinting = (value: boolean) => {
      skipTransitions();
      flushSync(() => setIsPrinting(value));
    };
    const handleBeforePrint = () => {
      setPrinting(true);
      finishAnimations();
    };
    const handleAfterPrint = () => setPrinting(false);

    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);
    return () => {
      window.removeEventListener("beforeprint", handleBeforePrint);
      window.removeEventListener("afterprint", handleAfterPrint);
    };
  }, []);

  const toggleMode = useCallback(() => {
    const next = OTHER_MODE[mode];
    saveMode(next);
    skipTransitions();
    setMode(next);
  }, [mode]);

  const themeMode = useMemo(() => ({ mode, toggleMode }), [mode, toggleMode]);

  return (
    <ThemeModeContext.Provider value={themeMode}>
      <ThemeProvider theme={theme}>
        <ScopedCssBaseline>{children}</ScopedCssBaseline>
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
};

export default AppContext;
