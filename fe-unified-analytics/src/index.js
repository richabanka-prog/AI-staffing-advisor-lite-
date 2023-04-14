import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import reportWebVitals from "./reportWebVitals";

import { FontStyles, GlobalStyle } from "./styles/GlobalStyles";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <>
    <FontStyles />
    <GlobalStyle />
    <App />
  </>
);

reportWebVitals();
