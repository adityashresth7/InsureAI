import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';
import { SmartToy, CheckCircle } from '@mui/icons-material';

const UpdateConfirmationCard = ({ text, data }) => {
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

      {/* Confirmation Card */}
      <Card
        sx={{
          background: 'rgba(76, 175, 80, 0.12)',
          backdropFilter: 'blur(10px)',
          borderRadius: '16px',
          border: '1px solid rgba(76, 175, 80, 0.3)',
          boxShadow: '0 4px 20px rgba(76, 175, 80, 0.2)',
          maxWidth: '500px',
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <CheckCircle
              sx={{
                color: '#4caf50',
                fontSize: 40,
              }}
            />
            <Box>
              <Typography
                variant="h6"
                sx={{
                  color: 'white',
                  fontWeight: 600,
                  mb: 0.5,
                }}
              >
                Update Confirmed
              </Typography>
              <Typography
                sx={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  fontSize: '14px',
                  lineHeight: 1.6,
                }}
              >
                {text || 'Your information has been successfully updated.'}
              </Typography>
            </Box>
          </Box>

          {/* Additional Data if present */}
          {data && typeof data === 'object' && Object.keys(data).length > 0 && (
            <Box
              sx={{
                mt: 2,
                pt: 2,
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <Typography
                sx={{
                  color: 'rgba(255, 255, 255, 0.5)',
                  fontSize: '12px',
                  mb: 1,
                  textTransform: 'uppercase',
                }}
              >
                Updated Information
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {Object.entries(data).map(([key, value]) => (
                  <Box
                    key={key}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <Typography
                      sx={{
                        color: 'rgba(255, 255, 255, 0.6)',
                        fontSize: '13px',
                        textTransform: 'capitalize',
                      }}
                    >
                      {key.replace(/([A-Z])/g, ' $1').trim()}:
                    </Typography>
                    <Typography
                      sx={{
                        color: 'white',
                        fontSize: '13px',
                        fontWeight: 500,
                      }}
                    >
                      {String(value)}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default UpdateConfirmationCard;
