import React from 'react';
import { Box, Typography, Card, CardContent, Chip } from '@mui/material';
import { SmartToy, Event, Schedule, Person, Info } from '@mui/icons-material';

const AppointmentListCard = ({ text, appointments }) => {
  if (!appointments || appointments.length === 0) {
    return (
      <Box sx={{ maxWidth: '80%' }}>
        <ChatMessageCard text={text || 'No appointments found.'} />
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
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

      {/* Appointments List */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {appointments.map((appointment) => (
          <Card
            key={appointment.id}
            sx={{
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(10px)',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateX(4px)',
                boxShadow: '0 4px 20px rgba(102, 126, 234, 0.2)',
                border: '1px solid rgba(102, 126, 234, 0.3)',
              },
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  mb: 2,
                }}
              >
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Event sx={{ color: '#14f4ff', fontSize: 20 }} />
                    <Typography sx={{ color: 'white', fontSize: '15px', fontWeight: 600 }}>
                      {new Date(appointment.appointmentDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Schedule sx={{ color: '#7b61ff', fontSize: 18 }} />
                    <Typography sx={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '14px' }}>
                      {appointment.timeSlot}
                    </Typography>
                  </Box>
                </Box>

                <Chip
                  label={appointment.status}
                  size="small"
                  sx={{
                    background:
                      appointment.status === 'SCHEDULED'
                        ? 'rgba(76, 175, 80, 0.2)'
                        : appointment.status === 'COMPLETED'
                        ? 'rgba(33, 150, 243, 0.2)'
                        : 'rgba(255, 152, 0, 0.2)',
                    color:
                      appointment.status === 'SCHEDULED'
                        ? '#4caf50'
                        : appointment.status === 'COMPLETED'
                        ? '#2196f3'
                        : '#ff9800',
                    border: '1px solid',
                    borderColor:
                      appointment.status === 'SCHEDULED'
                        ? 'rgba(76, 175, 80, 0.4)'
                        : appointment.status === 'COMPLETED'
                        ? 'rgba(33, 150, 243, 0.4)'
                        : 'rgba(255, 152, 0, 0.4)',
                    fontSize: '11px',
                  }}
                />
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Person sx={{ color: '#ff2e93', fontSize: 18 }} />
                <Typography sx={{ color: 'white', fontSize: '14px' }}>
                  {appointment.agentName}
                </Typography>
              </Box>

              {appointment.reason && (
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 1,
                    mt: 2,
                    pt: 2,
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <Info sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: 16, mt: 0.2 }} />
                  <Typography
                    sx={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontSize: '13px',
                      lineHeight: 1.5,
                    }}
                  >
                    {appointment.reason}
                  </Typography>
                </Box>
              )}

              <Typography
                sx={{
                  color: 'rgba(255, 255, 255, 0.3)',
                  fontSize: '10px',
                  mt: 2,
                }}
              >
                ID: {appointment.id}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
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

export default AppointmentListCard;
