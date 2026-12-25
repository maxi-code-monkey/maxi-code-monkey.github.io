import React from "react";
import ReactDOM from "react-dom/client";
// Without `.css`: this version of webpack can't resolve these packages' paths with it.
import "@fontsource-variable/red-hat-display/wght";
import "@fontsource-variable/red-hat-mono/wght";
import "@fontsource-variable/red-hat-text/wght";
import "@fontsource-variable/red-hat-text/wght-italic";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
