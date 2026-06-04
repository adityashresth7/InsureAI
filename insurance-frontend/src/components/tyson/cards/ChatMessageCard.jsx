import React from 'react';
import { Box, Typography } from '@mui/material';
import { SmartToy } from '@mui/icons-material';

const ChatMessageCard = ({ text }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        alignItems: 'flex-start',
        maxWidth: '80%',
      }}
    >
      {/* Tyson Avatar */}
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
        }}
      >
        <SmartToy sx={{ color: 'white', fontSize: 24 }} />
      </Box>

      {/* Message Bubble */}
      <Box
        sx={{
          background: 'rgba(102, 126, 234, 0.15)',
          backdropFilter: 'blur(10px)',
          borderRadius: '16px 16px 16px 4px',
          padding: 2,
          border: '1px solid rgba(102, 126, 234, 0.3)',
          boxShadow: '0 4px 16px rgba(102, 126, 234, 0.2)',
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

export default ChatMessageCard;
