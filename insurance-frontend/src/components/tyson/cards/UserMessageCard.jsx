import React from 'react';
import { Box, Typography } from '@mui/material';
import { Person } from '@mui/icons-material';

const UserMessageCard = ({ text }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        alignItems: 'flex-start',
        maxWidth: '80%',
        alignSelf: 'flex-end',
        flexDirection: 'row-reverse',
      }}
    >
      {/* User Avatar */}
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #14f4ff 0%, #7b61ff 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 4px 12px rgba(20, 244, 255, 0.4)',
        }}
      >
        <Person sx={{ color: 'white', fontSize: 24 }} />
      </Box>

      {/* Message Bubble */}
      <Box
        sx={{
          background: 'rgba(20, 244, 255, 0.15)',
          backdropFilter: 'blur(10px)',
          borderRadius: '16px 16px 4px 16px',
          padding: 2,
          border: '1px solid rgba(20, 244, 255, 0.3)',
          boxShadow: '0 4px 16px rgba(20, 244, 255, 0.2)',
        }}
      >
        <Typography
          sx={{
            color: 'white',
            fontSize: '15px',
            lineHeight: 1.6,
          }}
        >
          {text}
        </Typography>
      </Box>
    </Box>
  );
};

export default UserMessageCard;
