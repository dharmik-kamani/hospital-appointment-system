import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Layout & Views
import Baselayout from "./Lauout/Baselayout.jsx";
import Login from "./Componets/Login.jsx";
import Home from "./Componets/Home.jsx";
import Appointment from "./Componets/Appointment.jsx";
import About from "./Componets/About.jsx";
import Profile from "./Componets/Profile.jsx";
import AdminDashboard from "./Componets/AdminDashboard.jsx";
import HospitalDashboard from "./Componets/HospitalDashboard.jsx";
import AppointmentHistory from "./Componets/AppointmentHistory.jsx";

// ================= AUTH GUARDS =================
const RequireAuth = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect unauthorized roles to their matching default dashboard
    if (user.role === "admin") return <Navigate to="/admin" replace />;
    if (user.role === "hospital") return <Navigate to="/hospital" replace />;
    return <Navigate to="/home" replace />;
  }

  return children;
};

const PublicOnly = ({ children }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (token) {
    if (user.role === "admin") return <Navigate to="/admin" replace />;
    if (user.role === "hospital") return <Navigate to="/hospital" replace />;
    return <Navigate to="/home" replace />;
  }

  return children;
};

function App() {
  return (
    <Routes>
      {/* Public Login Route */}
      <Route
        path="/"
        element={
          <PublicOnly>
            <Login />
          </PublicOnly>
        }
      />

      {/* Protected Routes utilizing Baselayout */}
      <Route
        element={
          <RequireAuth>
            <Baselayout />
          </RequireAuth>
        }
      >
        {/* User (Patient) Only */}
        <Route
          path="/home"
          element={
            <RequireAuth allowedRoles={["user"]}>
              <Home />
            </RequireAuth>
          }
        />
        <Route
          path="/appointment"
          element={
            <RequireAuth allowedRoles={["user"]}>
              <Appointment />
            </RequireAuth>
          }
        />
        <Route
          path="/history"
          element={
            <RequireAuth allowedRoles={["user"]}>
              <AppointmentHistory />
            </RequireAuth>
          }
        />

        {/* Admin Only */}
        <Route
          path="/admin"
          element={
            <RequireAuth allowedRoles={["admin"]}>
              <AdminDashboard />
            </RequireAuth>
          }
        />

        {/* Hospital Only */}
        <Route
          path="/hospital"
          element={
            <RequireAuth allowedRoles={["hospital"]}>
              <HospitalDashboard />
            </RequireAuth>
          }
        />

        {/* Shared Routes */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
      </Route>

      {/* Fallback to root */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;