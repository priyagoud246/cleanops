

import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// common pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// community
import CommunityList from "./pages/community/CommunityList";
import CommunityCreate from "./pages/community/CommunityCreate";
import CommunityDetails from "./pages/community/CommunityDetails";

// citizen
import RaiseRequest from "./pages/citizen/RaiseRequest";
import MyRequests from "./pages/citizen/MyRequests";
import RequestDetails from "./pages/citizen/RequestDetails";

// operator
import OperatorAssigned from "./pages/operator/OperatorAssigned";

// admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminOperators from "./pages/admin/AdminOperators";
import AdminRequests from "./pages/admin/AdminRequests";

function App() {
  return (
    <AuthProvider>
      <Navbar />

      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Community (any logged-in user) */}
        <Route
          path="/community"
          element={
            <ProtectedRoute>
              <CommunityList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/community/create"
          element={
            <ProtectedRoute>
              <CommunityCreate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/community/:id"
          element={
            <ProtectedRoute>
              <CommunityDetails />
            </ProtectedRoute>
          }
        />

        {/* Citizen only */}
        <Route
          path="/raise-request"
          element={
            <ProtectedRoute roles={["citizen"]}>
              <RaiseRequest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-requests"
          element={
            <ProtectedRoute roles={["citizen"]}>
              <MyRequests />
            </ProtectedRoute>
          }
        />
        <Route
          path="/request/:id"
          element={
            <ProtectedRoute roles={["citizen"]}>
              <RequestDetails />
            </ProtectedRoute>
          }
        />

        {/* Operator only */}
        <Route
          path="/operator/assigned"
          element={
            <ProtectedRoute roles={["operator"]}>
              <OperatorAssigned />
            </ProtectedRoute>
          }
        />

        {/* Admin redirect */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={["wardAdmin", "superAdmin"]}>
              <Navigate to="/admin/dashboard" />
            </ProtectedRoute>
          }
        />

        {/* Admin only */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute roles={["wardAdmin", "superAdmin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute roles={["wardAdmin", "superAdmin"]}>
              <AdminAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/operators"
          element={
            <ProtectedRoute roles={["wardAdmin", "superAdmin"]}>
              <AdminOperators />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/requests"
          element={
            <ProtectedRoute roles={["wardAdmin", "superAdmin"]}>
              <AdminRequests />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;
