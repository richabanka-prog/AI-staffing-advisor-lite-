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
          <Route path="/" element={<MainApp />} end />
          <Route path="/error" element={<UnauthorizedAccess />} end />
        </Routes>
      </Router>
    </AuthenticatedRoute>
  );
}
export default App;
