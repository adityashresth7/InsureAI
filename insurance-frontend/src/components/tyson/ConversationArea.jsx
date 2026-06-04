import React, { useRef, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import MessageRenderer from './MessageRenderer';

const ConversationArea = ({ messages }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <Box
      sx={{
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(18px)',
        borderRadius: '24px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        padding: 3,
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        height: '70vh',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        '&::-webkit-scrollbar': {
          width: '8px',
        },
        '&::-webkit-scrollbar-track': {
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '10px',
        },
        '&::-webkit-scrollbar-thumb': {
          background: 'rgba(123, 97, 255, 0.5)',
          borderRadius: '10px',
          '&:hover': {
            background: 'rgba(123, 97, 255, 0.7)',
          },
        },
      }}
    >
      {messages.length === 0 ? (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            gap: 2,
          }}
        >
          <Typography
            variant="h5"
            sx={{
              color: 'rgba(255, 255, 255, 0.5)',
              textAlign: 'center',
            }}
          >
            Start a conversation with Tyson
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255, 255, 255, 0.3)',
              textAlign: 'center',
              maxWidth: '400px',
            }}
          >
            Click the microphone to ask about agents, policies, appointments, or any insurance-related queries.
          </Typography>
        </Box>
      ) : (
        <>
          {messages.map((message) => (
            <MessageRenderer key={message.id} message={message} />
          ))}
          <div ref={messagesEndRef} />
        </>
      )}
    </Box>
  );
};

export default ConversationArea;
