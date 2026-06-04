import React, { useEffect, useState } from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';
import { SmartToy, CheckCircle, Event, Schedule, Person, Cancel } from '@mui/icons-material';

const AppointmentSuccessCard = ({ text, appointment }) => {
  const [showConfetti, setShowConfetti] = useState(false);

  const isCancellation = text && text.toLowerCase().includes('cancelled');
  const title = isCancellation ? 'Appointment Cancelled' : 'Appointment Confirmed!';
  const IconComponent = isCancellation ? Cancel : CheckCircle;
  const iconColor = isCancellation ? '#ff2e93' : '#14f4ff';
  const cardBackground = isCancellation
    ? 'rgba(255, 46, 147, 0.1)'
    : 'rgba(20, 244, 255, 0.1)';
  const cardBorder = isCancellation
    ? '1px solid rgba(255, 46, 147, 0.3)'
    : '1px solid rgba(20, 244, 255, 0.2)';

  useEffect(() => {
    // Trigger celebration animation only for confirmations
    if (!isCancellation) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isCancellation]);

  if (!appointment) {
    return (
      <Box sx={{ maxWidth: '80%' }}>
        <ChatMessageCard text={text || 'Appointment details updated.'} />
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', position: 'relative' }}>
      {/* Celebration Effect (only for confirmation) */}
      {!isCancellation && showConfetti && (
        <Box
          sx={{
            position: 'absolute',
            top: -20,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 10,
            animation: 'celebration 3s ease-out',
            '@keyframes celebration': {
              '0%': {
                opacity: 1,
              },
              '100%': {
                opacity: 0,
              },
            },
          }}
        >
          {[...Array(20)].map((_, i) => (
            <Box
              key={i}
              sx={{
                position: 'absolute',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: ['#14f4ff', '#7b61ff', '#ff2e93', '#ffd700'][i % 4],
                top: '50%',
                left: '50%',
                animation: `particle ${1 + Math.random()}s ease-out`,
                animationDelay: `${Math.random() * 0.3}s`,
                '@keyframes particle': {
                  '0%': {
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1,
                  },
                  '100%': {
                    transform: `translate(${Math.random() * 200 - 100}px, ${
                      Math.random() * 200 - 100
                    }px) scale(0)`,
                    opacity: 0,
                  },
                },
              }}
            />
          ))}
        </Box>
      )}

      {/* Header */}
      <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
          }}
        >
          <SmartToy sx={{ color: 'white', fontSize: 24 }} />
        </Box>
        <Typography sx={{ color: 'white', fontSize: '15px' }}>{text}</Typography>
      </Box>

      {/* Success/Cancellation Card */}
      <Card
        sx={{
          background: cardBackground,
          backdropFilter: 'blur(12px)',
          borderRadius: '20px',
          border: cardBorder,
          boxShadow: `0 6px 24px ${
            isCancellation ? 'rgba(255, 46, 147, 0.2)' : 'rgba(20, 244, 255, 0.2)'
          }`,
          maxWidth: '500px',
          animation: 'pulse 1.5s infinite alternate',
          '@keyframes pulse': {
            '0%': {
              transform: 'scale(1)',
              boxShadow: `0 6px 24px ${
                isCancellation
                  ? 'rgba(255, 46, 147, 0.2)'
                  : 'rgba(20, 244, 255, 0.2)'
              }`,
            },
            '100%': {
              transform: 'scale(1.02)',
              boxShadow: `0 10px 30px ${
                isCancellation
                  ? 'rgba(255, 46, 147, 0.3)'
                  : 'rgba(20, 244, 255, 0.3)'
              }`,
            },
          },
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <IconComponent sx={{ color: iconColor, fontSize: 40, mr: 2 }} />
            <Typography variant="h5" sx={{ color: 'white', fontWeight: 'bold' }}>
              {title}
            </Typography>
          </Box>

          {/* Details */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Event sx={{ color: '#14f4ff', fontSize: 24 }} />
              <Box>
                <Typography
                  sx={{
                    color: 'rgba(255, 255, 255, 0.5)',
                    fontSize: '12px',
                    textTransform: 'uppercase',
                  }}
                >
                  Date
                </Typography>
                <Typography sx={{ color: 'white', fontSize: '16px', fontWeight: 500 }}>
                  {new Date(appointment.appointmentDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Schedule sx={{ color: '#7b61ff', fontSize: 24 }} />
              <Box>
                <Typography
                  sx={{
                    color: 'rgba(255, 255, 255, 0.5)',
                    fontSize: '12px',
                    textTransform: 'uppercase',
                  }}
                >
                  Time
                </Typography>
                <Typography sx={{ color: 'white', fontSize: '16px', fontWeight: 500 }}>
                  {appointment.timeSlot}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Person sx={{ color: '#ff2e93', fontSize: 24 }} />
              <Box>
                <Typography
                  sx={{
                    color: 'rgba(255, 255, 255, 0.5)',
                    fontSize: '12px',
                    textTransform: 'uppercase',
                  }}
                >
                  Agent
                </Typography>
                <Typography sx={{ color: 'white', fontSize: '16px', fontWeight: 500 }}>
                  {appointment.agentName}
                </Typography>
              </Box>
            </Box>

            {appointment.reason && (
              <Box
                sx={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  padding: 2,
                  mt: 1,
                }}
              >
                <Typography
                  sx={{
                    color: 'rgba(255, 255, 255, 0.5)',
                    fontSize: '12px',
                    mb: 0.5,
                    textTransform: 'uppercase',
                  }}
                >
                  Reason
                </Typography>
                <Typography sx={{ color: 'white', fontSize: '14px' }}>
                  {appointment.reason}
                </Typography>
              </Box>
            )}
          </Box>

          {/* Appointment ID */}
          <Typography
            sx={{
              color: 'rgba(255, 255, 255, 0.3)',
              fontSize: '11px',
              mt: 3,
            }}
          >
            Appointment ID: {appointment.id} • Status: {appointment.status}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

const ChatMessageCard = ({ text }) => {
  return (
    <Box
      sx={{
        background: 'rgba(102, 126, 234, 0.15)',
        backdropFilter: 'blur(10px)',
        borderRadius: '16px',
        padding: 2,
        border: '1px solid rgba(102, 126, 234, 0.3)',
      }}
    >
      <Typography sx={{ color: 'white', fontSize: '15px' }}>{text}</Typography>
    </Box>
  );
};

export default AppointmentSuccessCard;
