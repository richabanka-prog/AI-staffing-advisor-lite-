import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "react-query";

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

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthenticatedRoute>
        <Router>
          <Routes>
            <Route path="error" element={<UnauthorizedAccess />} />
            <Route path="/*" element={<MainApp />} />
            {/* <Route path="404" exact element={<PageNotFound />} /> */}
          </Routes>
        </Router>
      </AuthenticatedRoute>
    </QueryClientProvider>
  );
}
export default App;
