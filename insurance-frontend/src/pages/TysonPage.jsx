import React, { useState, useEffect } from 'react';
import { Box, Typography, Container } from '@mui/material';
import { Navigate } from 'react-router-dom';
import VoiceController from '../components/tyson/VoiceController';
import ConversationArea from '../components/tyson/ConversationArea';
import CosmicBackground from '../components/tyson/CosmicBackground';

const TysonPage = () => {
  const [messages, setMessages] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const token = localStorage.getItem('token');

  // If no token, redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const handleTysonResponse = (response) => {
    console.log('📥 Handling Tyson Response:', response);
    
    const { text, intent, uiType, data } = response;
    
    const newMessage = {
      id: `tyson-${Date.now()}`,
      from: 'tyson',
      uiType,
      text,
      payload: data,
      intent,
    };

    console.log('💬 New message to display:', newMessage);
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleUserMessage = (transcribedText) => {
    // Only add a message if there is a non-empty transcript
    if (transcribedText && transcribedText.trim()) {
      const userMessage = {
        id: `user-${Date.now()}`,
        from: 'user',
        text: transcribedText,
      };
      setMessages((prev) => [...prev, userMessage]);
    } else {
      console.log('No valid transcript received. Not adding a user message.');
      // We still need to handle the case where audio was sent but no text was transcribed.
      // The backend will respond, but there won't be a corresponding user message bubble.
      // To fix this, we can add a placeholder if the audio was sent anyway.
      // However, the current logic in VoiceController sends audio regardless of transcript.
      // Let's add the placeholder back for now if the transcript is empty,
      // but log that it happened.
      const userMessage = {
        id: `user-${Date.now()}`,
        from: 'user',
        text: '🎙 Voice message (no speech detected)',
      };
      setMessages((prev) => [...prev, userMessage]);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #050816 0%, #1a1033 50%, #0a0e27 100%)',
      }}
    >
      {/* Cosmic Background */}
      <CosmicBackground />

      {/* Main Content */}
      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 2,
          py: 4,
        }}
      >
        {/* Header */}
        <Box
          sx={{
            textAlign: 'center',
            mb: 4,
            mt: 2,
          }}
        >
          <Typography
            variant="h3"
            sx={{
              background: 'linear-gradient(135deg, #14f4ff 0%, #7b61ff 50%, #ff2e93 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 700,
              mb: 1,
              textShadow: '0 0 40px rgba(20, 244, 255, 0.3)',
            }}
          >
            Tyson – Your AI Insurance Assistant
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: 300,
            }}
          >
            Ask about agents, policies, appointments, and coverage.
          </Typography>
        </Box>

        {/* Main Layout */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
            gap: 3,
            minHeight: '70vh',
          }}
        >
          {/* Left: Conversation Area */}
          <ConversationArea messages={messages} />

          {/* Right: Voice Controller */}
          <VoiceController
            isRecording={isRecording}
            setIsRecording={setIsRecording}
            onResponse={handleTysonResponse}
            onUserMessage={handleUserMessage}
          />
        </Box>
      </Container>
    </Box>
  );
};

export default TysonPage;
