import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import AdminLogin from "./pages/AdminLogin";
import AdminSignup from "./pages/AdminSignup";
import StudentLogin from "./pages/StudentLogin";
import StudentSignup from "./pages/StudentSignup";

import AdminDashboard from "./pages/AdminDashboard";
import Departments from "./pages/Departments";
import Students from "./pages/Students";
import Ideas from "./pages/Ideas";

import StudentDashboard from "./pages/StudentDashboard";
import SubmitIdea from "./pages/SubmitIdea";
import MyIdeas from "./pages/MyIdeas";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/student/login" replace />} />

      {/* Auth */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/signup" element={<AdminSignup />} />
      <Route path="/student/login" element={<StudentLogin />} />
      <Route path="/student/signup" element={<StudentSignup />} />

      {/* Admin */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/departments"
        element={
          <ProtectedRoute role="admin">
            <Departments />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students"
        element={
          <ProtectedRoute role="admin">
            <Students />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/ideas"
        element={
          <ProtectedRoute role="admin">
            <Ideas />
          </ProtectedRoute>
        }
      />

      {/* Student */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/submit-idea"
        element={
          <ProtectedRoute role="student">
            <SubmitIdea />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/my-ideas"
        element={
          <ProtectedRoute role="student">
            <MyIdeas />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
