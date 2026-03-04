import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import * as Sentry from "@sentry/react";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Pages from "./pages";
import AuthenticatedRoute from "./components/common/AuthenticatedRoute";
import PageNotFound from "./pages/PageNotFound";

import { getItemFromLocalStorage } from "./helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "./constants/AppConstants";
import { NOT_FOUND_ROUTE_IDENTIFIER } from "./constants/AppRoutes";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      enabled:
        !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
    },
  },
});

const SentryRoutes = Sentry.withSentryReactRouterV6Routing(Routes);

function App() {

  useEffect(() => {
    if (!!window?.clarity) {
      const email = getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL);
      if (!!email) {
        window.clarity("identify", email, null, null, email);
      }
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthenticatedRoute>
        <Router>
          <SentryRoutes>
            <Route path="/*" element={<Pages />} />
            <Route path={NOT_FOUND_ROUTE_IDENTIFIER} exact element={<PageNotFound />} />
          </SentryRoutes>
        </Router>
      </AuthenticatedRoute>
      <ToastContainer style={{ zIndex: 1001 }} />
    </QueryClientProvider>
  );
}
export default App;
