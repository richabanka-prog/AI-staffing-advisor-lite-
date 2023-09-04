import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from 'react-query';

import UnauthorizedAccess from "./components/UnauthorizedAccess";
import MainApp from "./components/MainApp";
import { AuthenticatedRoute } from './components/common';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthenticatedRoute>
        <Router>
          <Routes>
            <Route path="error" element={<UnauthorizedAccess />} />
            <Route path="/*" element={<MainApp />} />
          </Routes>
        </Router>
      </AuthenticatedRoute>
    </QueryClientProvider>
  );
}
export default App;
