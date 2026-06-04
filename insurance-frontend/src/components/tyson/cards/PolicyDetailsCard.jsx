import React from 'react';
import { Box, Typography, Card, CardContent, Chip } from '@mui/material';
import { SmartToy, HealthAndSafety, AttachMoney, CheckCircle } from '@mui/icons-material';

const PolicyDetailsCard = ({ text, policy }) => {
  if (!policy) {
    return (
      <Box sx={{ maxWidth: '80%' }}>
        <ChatMessageCard text={text || 'Policy details not available.'} />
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

      {/* Policy Card */}
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '6px',
            background: 'linear-gradient(90deg, #14f4ff, #7b61ff, #ff2e93)',
          },
        }}
      >
        <CardContent sx={{ p: 3 }}>
          {/* Plan Name */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <HealthAndSafety sx={{ color: '#7b61ff', fontSize: 32 }} />
            <Typography
              variant="h5"
              sx={{
                color: 'white',
                fontWeight: 700,
              }}
            >
              {policy.planName}
            </Typography>
          </Box>

          {/* Status */}
          <Chip
            label={policy.status}
            size="small"
            icon={<CheckCircle />}
            sx={{
              background:
                policy.status === 'ACTIVE'
                  ? 'rgba(76, 175, 80, 0.2)'
                  : 'rgba(255, 152, 0, 0.2)',
              color: policy.status === 'ACTIVE' ? '#4caf50' : '#ff9800',
              border: '1px solid',
              borderColor:
                policy.status === 'ACTIVE'
                  ? 'rgba(76, 175, 80, 0.4)'
                  : 'rgba(255, 152, 0, 0.4)',
              mb: 3,
            }}
          />

          {/* Details Grid */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 3,
              mb: 3,
            }}
          >
            <Box>
              <Typography
                sx={{
                  color: 'rgba(255, 255, 255, 0.5)',
                  fontSize: '12px',
                  mb: 0.5,
                  textTransform: 'uppercase',
                }}
              >
                Premium
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AttachMoney sx={{ color: '#14f4ff', fontSize: 20 }} />
                <Typography
                  sx={{
                    color: 'white',
                    fontSize: '20px',
                    fontWeight: 600,
                  }}
                >
                  ₹{policy.premium?.toLocaleString()}
                </Typography>
              </Box>
            </Box>

            <Box>
              <Typography
                sx={{
                  color: 'rgba(255, 255, 255, 0.5)',
                  fontSize: '12px',
                  mb: 0.5,
                  textTransform: 'uppercase',
                }}
              >
                Coverage Amount
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AttachMoney sx={{ color: '#ff2e93', fontSize: 20 }} />
                <Typography
                  sx={{
                    color: 'white',
                    fontSize: '20px',
                    fontWeight: 600,
                  }}
                >
                  ₹{policy.coverageAmount?.toLocaleString()}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Coverage Summary */}
          {policy.coverageSummary && (
            <Box
              sx={{
                background: 'rgba(123, 97, 255, 0.1)',
                borderRadius: '12px',
                padding: 2,
                border: '1px solid rgba(123, 97, 255, 0.2)',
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
                Coverage Summary
              </Typography>
              <Typography
                sx={{
                  color: 'white',
                  fontSize: '14px',
                  lineHeight: 1.6,
                }}
              >
                {policy.coverageSummary}
              </Typography>
            </Box>
          )}

          {/* Benefits */}
          {policy.benefits && policy.benefits.length > 0 && (
            <Box sx={{ mt: 2 }}>
              <Typography
                sx={{
                  color: 'rgba(255, 255, 255, 0.5)',
                  fontSize: '12px',
                  mb: 1,
                  textTransform: 'uppercase',
                }}
              >
                Benefits
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {policy.benefits.map((benefit, index) => (
                  <Chip
                    key={index}
                    label={benefit}
                    size="small"
                    sx={{
                      background: 'rgba(20, 244, 255, 0.15)',
                      color: '#14f4ff',
                      border: '1px solid rgba(20, 244, 255, 0.3)',
                    }}
                  />
                ))}
              </Box>
            </Box>
          )}

          {/* Policy ID */}
          <Typography
            sx={{
              color: 'rgba(255, 255, 255, 0.3)',
              fontSize: '11px',
              mt: 3,
            }}
          >
            Policy ID: {policy.userPolicyId}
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

export default PolicyDetailsCard;
