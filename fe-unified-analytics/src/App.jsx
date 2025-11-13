import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "react-query";
import * as Sentry from "@sentry/react";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Pages from "./pages";
import AuthenticatedRoute from "./components/common/AuthenticatedRoute";
import PageNotFound from "./pages/PageNotFound";

import { getItemFromLocalStorage } from "./helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY, EMAIL_LS_KEY } from "./constants/AppConstants";
import { NOT_FOUND_ROUTE_IDENTIFIER } from "./constants/AppRoutes";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      enabled:
        !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
  },
});

const SentryRoutes = Sentry.withSentryReactRouterV6Routing(Routes);

function App() {

  useEffect(() => {
    if (!!window?.clarity) {
      const email = getItemFromLocalStorage(EMAIL_LS_KEY);
      console.log("Identifying user by email", email);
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
