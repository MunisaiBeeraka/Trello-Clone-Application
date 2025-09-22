import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./componenets/Login";
import ProtectedRoute from "./componenets/ProtectedRoute";
import Dashboard from "./dashboardComponents/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
