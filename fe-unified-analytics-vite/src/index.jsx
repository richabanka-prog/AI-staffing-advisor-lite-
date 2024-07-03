import React from "react";
import ReactDOM from "react-dom/client";
import * as Sentry from "@sentry/react";
import { Replay } from "@sentry/browser"
import {
  createRoutesFromChildren,
  matchRoutes,
  useLocation,
  useNavigationType
} from "react-router-dom";

import App from "./App";
import Maintenance from "./pages/Maintenance"

import { FontStyles, GlobalStyle } from "./styles/GlobalStyles";

import {
  SENTRY_DSN,
  SENTRY_RELEASE,
  SENTRY_ENVIRONMENT
} from "./constants/Environment"

const root = ReactDOM.createRoot(document.getElementById("root"));


const MANINTANENCE_MODE = import.meta.env.UA_MAINTAINENCE === "true"

Sentry.init({
  dsn: SENTRY_DSN,
  environment: SENTRY_ENVIRONMENT,
  release: SENTRY_RELEASE,

  integrations: [
    new Replay({
      maskAllText: true,
      blockAllMedia: true,
    }),
    new Sentry.BrowserTracing({
      // tracePropagationTargets: ["localhost", /^https:\/\/yourserver\.io\/api/],
      routingInstrumentation: Sentry.reactRouterV6Instrumentation(
        React.useEffect,
        useLocation,
        useNavigationType,
        createRoutesFromChildren,
        matchRoutes
      ),
    }),
  ],

  // Set tracesSampleRate to 1.0 to capture 100%
  // of transactions for performance monitoring.
  // We recommend adjusting this value in production
  tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});

const AppToRender = MANINTANENCE_MODE ? Maintenance : App

root.render(
  <>
    <FontStyles />
    <GlobalStyle />
    <AppToRender />
  </>
)
