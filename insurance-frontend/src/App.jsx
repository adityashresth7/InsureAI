import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import { AuthProvider } from "./context/AuthContext";
import theme from "./theme/muiTheme";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AgentList from "./pages/AgentList";
import MyAppointments from "./pages/MyAppointments";
import PolicyList from "./pages/PolicyList";
import MyPolicies from "./pages/MyPolicies";
import AdminDashboard from "./pages/AdminDashboard";
import AgentDashboard from "./pages/AgentDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import ProtectedPageLayout from "./components/ProtectedPageLayout";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";   // 🔥 Added
import TysonPage from "./pages/TysonPage";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <BrowserRouter>
          <Navbar />
          <Toaster />

          <Routes>
            {/* Default Redirect */}
            <Route path="/" element={<Navigate to="/agents" replace />} />

            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Forgot / Reset Password */}
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Verify Email */}
            <Route path="/verify-email" element={<VerifyEmail />} />   {/* 🔥 Added */}

            {/* Tyson AI Assistant */}
            <Route path="/tyson" element={<TysonPage />} />

            {/* Protected Routes */}
            <Route
              path="/agents"
              element={
                <ProtectedRoute>
                  <ProtectedPageLayout>
                    <AgentList />
                  </ProtectedPageLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/appointments"
              element={
                <ProtectedRoute>
                  <ProtectedPageLayout>
                    <MyAppointments />
                  </ProtectedPageLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/policies"
              element={
                <ProtectedRoute>
                  <ProtectedPageLayout>
                    <PolicyList />
                  </ProtectedPageLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-policies"
              element={
                <ProtectedRoute>
                  <ProtectedPageLayout>
                    <MyPolicies />
                  </ProtectedPageLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <ProtectedPageLayout>
                    <AdminDashboard />
                  </ProtectedPageLayout>
                </ProtectedRoute>
              }
            />

            <Route 
              path="/agent-dashboard" 
              element={
                <ProtectedPageLayout>
                  <AgentDashboard />
                </ProtectedPageLayout>
              } 
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
