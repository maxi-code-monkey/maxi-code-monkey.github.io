import React, { useMemo } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { getTheme } from "../utils/theme";

interface Props {
  children: JSX.Element;
}

const AppContext = ({ children }: Props) => {
  const defaultTheme = useMemo(() => getTheme(), []);

  return <ThemeProvider theme={defaultTheme}>{children}</ThemeProvider>;
};

export default AppContext;
