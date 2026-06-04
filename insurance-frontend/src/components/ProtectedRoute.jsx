import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { CircularProgress, Box } from "@mui/material";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();

  // Show small loader while user info is initializing
  if (user === undefined || user === null) {
    const token = localStorage.getItem("token");
    if (!token) {
      return <Navigate to="/login" replace />;
    }
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="80vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  // If user not logged in → redirect to login
  if (!user?.token) {
    return <Navigate to="/login" replace />;
  }

  // If user logged in → render protected page
  return children;
};

export default ProtectedRoute;
