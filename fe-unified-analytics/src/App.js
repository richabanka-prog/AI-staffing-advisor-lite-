import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "react-query";
import * as Sentry from "@sentry/react";

import UnauthorizedAccess from "./components/UnauthorizedAccess";
import MainApp from "./components/MainApp";
import { AuthenticatedRoute } from "./components/common";
import PageNotFound from "./components/PageNotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      enabled:
        !!localStorage.getItem("accessToken") &&
        !!localStorage.getItem("lookerAccessToken"),
    },
  },
});

const SentryRoutes = Sentry.withSentryReactRouterV6Routing(Routes);


function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthenticatedRoute>
        <Router>
          <SentryRoutes>
            <Route path="error" element={<UnauthorizedAccess />} />
            <Route path="/*" element={<MainApp />} />
            <Route path="404" exact element={<PageNotFound />} />
          </SentryRoutes>
        </Router>
      </AuthenticatedRoute>
    </QueryClientProvider>
  );
}
export default App;
