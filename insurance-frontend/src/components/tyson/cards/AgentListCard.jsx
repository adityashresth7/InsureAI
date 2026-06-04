import React from 'react';
import { Box, Typography, Chip, Grid, Card, CardContent } from '@mui/material';
import { SmartToy, LocationOn, Work, CheckCircle } from '@mui/icons-material';

const AgentListCard = ({ text, agents }) => {
  if (!agents || agents.length === 0) {
    return (
      <Box sx={{ maxWidth: '80%' }}>
        <ChatMessageCard text={text || 'No agents found.'} />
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

      {/* Agent Cards */}
      <Grid container spacing={2}>
        {agents.map((agent) => (
          <Grid item xs={12} sm={6} md={4} key={agent.id}>
            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(10px)',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                  transform: 'translateY(-4px) scale(1.02)',
                  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
                  border: '1px solid rgba(102, 126, 234, 0.4)',
                },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: 'linear-gradient(90deg, #14f4ff, #7b61ff, #ff2e93)',
                },
              }}
            >
              <CardContent>
                <Typography
                  variant="h6"
                  sx={{
                    color: 'white',
                    fontWeight: 600,
                    mb: 1,
                  }}
                >
                  {agent.name}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Work sx={{ color: '#7b61ff', fontSize: 18 }} />
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
                    {agent.specialization}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <LocationOn sx={{ color: '#14f4ff', fontSize: 18 }} />
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
                    {agent.location}
                  </Typography>
                </Box>

                <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip
                    label={agent.availability}
                    size="small"
                    icon={<CheckCircle />}
                    sx={{
                      background:
                        agent.availability === 'AVAILABLE'
                          ? 'rgba(76, 175, 80, 0.2)'
                          : 'rgba(255, 152, 0, 0.2)',
                      color: agent.availability === 'AVAILABLE' ? '#4caf50' : '#ff9800',
                      border: '1px solid',
                      borderColor:
                        agent.availability === 'AVAILABLE'
                          ? 'rgba(76, 175, 80, 0.4)'
                          : 'rgba(255, 152, 0, 0.4)',
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    color: 'rgba(255, 255, 255, 0.5)',
                    fontSize: '12px',
                    mt: 2,
                  }}
                >
                  {agent.email}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

// Fallback for chat message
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

export default AgentListCard;
