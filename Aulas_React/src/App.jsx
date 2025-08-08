import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Principal from "./pages/Principal";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/*" element={<Principal />} />

        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
