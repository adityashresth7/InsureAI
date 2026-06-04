import React from 'react';
import { Box } from '@mui/material';
import TysonFloatingButton from './TysonFloatingButton';
import { useAuth } from '../context/AuthContext';

const ProtectedPageLayout = ({ children }) => {
  const { user } = useAuth();

  // Determine if user is staff (Admin or Agent)
  const role = user?.role;
  const roles = Array.isArray(role) ? role : [role];
  const isStaff = roles.some(r => r === 'ROLE_ADMIN' || r === 'ROLE_AGENT');

  return (
    <Box>
      {children}
      {/* Only show Tyson for regular users (Customers) */}
      {!isStaff && <TysonFloatingButton />}
    </Box>
  );
};

export default ProtectedPageLayout;
