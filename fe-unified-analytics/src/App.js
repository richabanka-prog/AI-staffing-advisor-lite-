import React from "react";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import UnauthorizedAccess from "./components/UnauthorizedAccess";
import MainApp from "./components/MainApp";
import { AuthenticatedRoute } from './components/common';

function App() {
  return (
    <AuthenticatedRoute>
      <Router>
        <Routes>
          <Route index element={<MainApp />} />
          <Route path="error" element={<UnauthorizedAccess />} />
          <Route path="/*" element={<MainApp />} />
        </Routes>
      </Router>
    </AuthenticatedRoute>
  );
}
export default App;
