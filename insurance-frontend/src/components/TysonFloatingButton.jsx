import React from 'react';
import { Box, Button } from '@mui/material';
import { SmartToy } from '@mui/icons-material';

const TysonFloatingButton = () => {
  const handleOpenTyson = () => {
    window.open('/tyson', '_blank');
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 9999,
      }}
    >
      <Button
        variant="contained"
        onClick={handleOpenTyson}
        startIcon={<SmartToy />}
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #14f4ff 100%)',
          color: 'white',
          padding: '12px 24px',
          borderRadius: '50px',
          fontSize: '16px',
          fontWeight: 600,
          textTransform: 'none',
          boxShadow: '0 8px 32px rgba(102, 126, 234, 0.4)',
          transition: 'all 0.3s ease',
          '&:hover': {
            background: 'linear-gradient(135deg, #764ba2 0%, #667eea 50%, #ff2e93 100%)',
            transform: 'translateY(-2px)',
            boxShadow: '0 12px 40px rgba(102, 126, 234, 0.6)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        }}
      >
        Tyson – AI Assistant
      </Button>
    </Box>
  );
};

export default TysonFloatingButton;
