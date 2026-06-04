import React, { useState, useRef, useEffect } from 'react';
import { Box, IconButton, Typography, CircularProgress } from '@mui/material';
import { Mic, Stop } from '@mui/icons-material';
import toast from 'react-hot-toast';
import api from '../../api/axiosConfig';

const VoiceController = ({ isRecording, setIsRecording, onResponse, onUserMessage }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const transcriptRef = useRef('');

  const sendTextToTyson = async (text) => {
    if (!text || !text.trim()) {
      toast.error('No speech detected. Please try again.');
      return;
    }

    console.log('📝 Sending text to Tyson...');
    console.log('Text:', text);

    try {
      setIsProcessing(true);
      const res = await api.post('/tyson/text', { text });

      console.log('Response status:', res.status);

      const tysonResponse = res.data;
      console.log('✅ Tyson Response:', tysonResponse);
      console.log('  - Text:', tysonResponse.text);
      console.log('  - Intent:', tysonResponse.intent);
      console.log('  - UI Type:', tysonResponse.uiType);
      console.log('  - Data:', tysonResponse.data);

      onResponse(tysonResponse);
    } catch (error) {
      console.error('❌ Error sending text:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to communicate with Tyson';
      toast.error(errorMessage);

      onResponse({
        text: 'Sorry, I encountered an error processing your request. Please try again.',
        intent: 'ERROR',
        uiType: 'CHAT_MESSAGE',
        data: null,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const startRecording = () => {
    try {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

      if (!SpeechRecognition) {
        console.warn('Speech recognition not supported');
        toast.error('Speech recognition not supported in this browser');
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        console.log('🎤 Speech recognition started');
        setIsListening(true);
        setIsRecording(true);
        // Do not reset transcript here to allow accumulation across pauses
      };

      recognition.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = transcriptRef.current; // Start with what's already finalized

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const t = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            // The final result from this event.
            // We need to build the full final string from all final results.
            finalTranscript = ''; // Reset and rebuild
            for (let j = 0; j < event.results.length; j++) {
              if(event.results[j].isFinal) {
                finalTranscript += event.results[j][0].transcript + ' ';
              }
            }
          } else {
            interimTranscript += t;
          }
        }

        transcriptRef.current = finalTranscript;
        setTranscript(finalTranscript + interimTranscript);
        console.log('📝 Transcript:', finalTranscript + interimTranscript);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error !== 'no-speech') {
          toast.error('Speech recognition error: ' + event.error);
        }
      };

      recognition.onend = () => {
        console.log('🎤 Speech recognition ended');
        setIsListening(false);
        setIsRecording(false);

        // When recognition stops, send the final transcript
        const finalText = transcriptRef.current.trim();
        if (finalText) {
          onUserMessage(finalText);      // show user bubble immediately
          sendTextToTyson(finalText);    // call backend
        } else {
          console.log('No final transcript captured.');
        }

        // reset
        setTranscript('');
        transcriptRef.current = '';
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (error) {
      console.error('Error starting speech recognition:', error);
      toast.error('Could not start voice recognition.');
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current && isRecording) {
      recognitionRef.current.stop();
      // onend will handle sending text + resetting
    }
  };

  const handleMicClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <Box
      sx={{
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(18px)',
        borderRadius: '24px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        padding: 4,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '400px',
      }}
    >
      {/* Glowing border effect */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          borderRadius: '24px',
          padding: '2px',
          background: 'linear-gradient(135deg, #14f4ff, #7b61ff, #ff2e93)',
          opacity: 0.3,
          zIndex: -1,
        }}
      />

      <Typography
        variant="h5"
        sx={{
          color: 'white',
          fontWeight: 600,
          mb: 2,
          textAlign: 'center',
        }}
      >
        Voice Control
      </Typography>

      {/* Mic Button */}
      <Box sx={{ position: 'relative' }}>
        <IconButton
          onClick={handleMicClick}
          disabled={isProcessing}
          sx={{
            width: 120,
            height: 120,
            background: isRecording
              ? 'linear-gradient(135deg, #ff2e93 0%, #ff6b6b 100%)'
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            transition: 'all 0.3s ease',
            boxShadow: isRecording
              ? '0 0 40px rgba(255, 46, 147, 0.6)'
              : '0 0 30px rgba(102, 126, 234, 0.4)',
            animation: isRecording ? 'pulse 1.5s ease-in-out infinite' : 'none',
            '&:hover': {
              background: isRecording
                ? 'linear-gradient(135deg, #ff6b6b 0%, #ff2e93 100%)'
                : 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
              transform: 'scale(1.05)',
            },
            '@keyframes pulse': {
              '0%, 100%': {
                boxShadow: '0 0 40px rgba(255, 46, 147, 0.6)',
                transform: 'scale(1)',
              },
              '50%': {
                boxShadow: '0 0 60px rgba(255, 46, 147, 0.9)',
                transform: 'scale(1.05)',
              },
            },
          }}
        >
          {isProcessing ? (
            <CircularProgress size={50} sx={{ color: 'white' }} />
          ) : isRecording ? (
            <Stop sx={{ fontSize: 50 }} />
          ) : (
            <Mic sx={{ fontSize: 50 }} />
          )}
        </IconButton>
      </Box>

      {/* Status Text */}
      <Typography
        variant="body1"
        sx={{
          color: 'rgba(255, 255, 255, 0.9)',
          textAlign: 'center',
          fontWeight: 500,
        }}
      >
        {isProcessing
          ? 'Processing your request...'
          : isRecording
          ? 'Listening... tap to stop'
          : 'Tap to talk to Tyson'}
      </Typography>

      {/* Live Transcript Display */}
      {isRecording && transcript && (
        <Box
          sx={{
            background: 'rgba(20, 244, 255, 0.1)',
            border: '1px solid rgba(20, 244, 255, 0.3)',
            borderRadius: '12px',
            padding: 2,
            minHeight: '60px',
            maxHeight: '120px',
            overflowY: 'auto',
            width: '100%',
            '&::-webkit-scrollbar': {
              width: '4px',
            },
            '&::-webkit-scrollbar-thumb': {
              background: 'rgba(20, 244, 255, 0.5)',
              borderRadius: '4px',
            },
          }}
        >
          <Typography
            sx={{
              color: '#14f4ff',
              fontSize: '14px',
              fontStyle: 'italic',
              textAlign: 'center',
              lineHeight: 1.6,
            }}
          >
            "{transcript}"
          </Typography>
        </Box>
      )}

      {/* Instructions */}
      <Box
        sx={{
          mt: 'auto',
          pt: 2,
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          width: '100%',
        }}
      >
        <Typography
          variant="caption"
          sx={{
            color: 'rgba(255, 255, 255, 0.6)',
            textAlign: 'center',
            display: 'block',
            lineHeight: 1.6,
          }}
        >
          Click to start recording. Your speech will be transcribed in real-time.
        </Typography>
        {!(window.SpeechRecognition || window.webkitSpeechRecognition) && (
          <Typography
            variant="caption"
            sx={{
              color: 'rgba(255, 152, 0, 0.8)',
              textAlign: 'center',
              display: 'block',
              mt: 1,
              fontSize: '10px',
            }}
          >
            ⚠️ Speech-to-text not supported in this browser
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default VoiceController;
