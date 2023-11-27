import React from "react";
import ReactDOM from "react-dom/client";
import * as Sentry from "@sentry/react";
import Smartlook from 'smartlook-client'
import { BrowserTracing } from "@sentry/tracing";
import { Replay } from "@sentry/browser"

import App from "./App";
// import Maintenance from "./pages/Maintenance"
import reportWebVitals from "./reportWebVitals";

import { FontStyles, GlobalStyle } from "./styles/GlobalStyles";

const root = ReactDOM.createRoot(document.getElementById("root"));

Sentry.init({
  dsn: process.env.REACT_APP_SENTRY_DSN,
  environment: process.env.REACT_APP_SENTRY_ENVIRONMENT,
  release: process.env.REACT_APP_SENTRY_RELEASE,

  integrations: [
    new BrowserTracing(),
    new Replay({
      maskAllText: true,
      blockAllMedia: true,
    }),
  ],

  // Set tracesSampleRate to 1.0 to capture 100%
  // of transactions for performance monitoring.
  // We recommend adjusting this value in production
  tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});

Smartlook.init('325d1b57ffc83b274b1cba339d4060d2190b41a2')

root.render(
  <>
    <FontStyles />
    <GlobalStyle />
    <App />
    {/* <Maintenance /> */}
  </>
);

reportWebVitals();
