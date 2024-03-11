import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "react-query";
import * as Sentry from "@sentry/react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import MainApp from "./components/MainApp";
import AuthenticatedRoute from "./components/common/AuthenticatedRoute";
import PageNotFound from "./pages/PageNotFound";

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
            <Route path="/*" element={<MainApp />} />
            <Route path="404" exact element={<PageNotFound />} />
          </SentryRoutes>
        </Router>
      </AuthenticatedRoute>
      <ToastContainer />
    </QueryClientProvider>
  );
}
export default App;
