import React from 'react';
import { Box, Button, Typography } from '@mui/material';

const TestResponsePanel = ({ onTestResponse }) => {
  const testResponses = {
    agentList: {
      text: "Here are the available agents in your area:",
      intent: "SHOW_AVAILABLE_AGENTS",
      uiType: "AGENT_LIST",
      data: [
        {
          id: 1,
          name: "John Smith",
          specialization: "Health Insurance",
          availability: "AVAILABLE",
          location: "New York",
          username: "jsmith",
          email: "john.smith@insurance.com"
        },
        {
          id: 2,
          name: "Sarah Johnson",
          specialization: "Life Insurance",
          availability: "BUSY",
          location: "Los Angeles",
          username: "sjohnson",
          email: "sarah.johnson@insurance.com"
        },
        {
          id: 3,
          name: "Mike Wilson",
          specialization: "Auto Insurance",
          availability: "AVAILABLE",
          location: "Chicago",
          username: "mwilson",
          email: "mike.wilson@insurance.com"
        }
      ]
    },
    policyDetails: {
      text: "Here are your policy details:",
      intent: "SHOW_POLICY_DETAILS",
      uiType: "POLICY_DETAILS_CARD",
      data: {
        userPolicyId: 10,
        planName: "Super Health Plan",
        status: "ACTIVE",
        premium: 5000,
        coverageAmount: 500000,
        coverageSummary: "Covers hospitalization up to 5 lakhs with cashless treatment.",
        benefits: ["Cashless Treatment", "Pre-existing Disease Cover", "Maternity Benefits"]
      }
    },
    appointmentSuccess: {
      text: "Good news! Your appointment has been successfully booked.",
      intent: "BOOK_APPOINTMENT",
      uiType: "APPOINTMENT_SUCCESS_CARD",
      data: {
        id: 20,
        appointmentDate: "2025-11-25",
        timeSlot: "15:00",
        agentName: "John Smith",
        reason: "Health insurance discussion",
        status: "SCHEDULED"
      }
    },
    appointmentList: {
      text: "Here are your upcoming appointments:",
      intent: "VIEW_APPOINTMENTS",
      uiType: "APPOINTMENT_LIST",
      data: [
        {
          id: 20,
          appointmentDate: "2025-11-25",
          timeSlot: "15:00",
          agentName: "John Smith",
          reason: "Health insurance discussion",
          status: "SCHEDULED"
        },
        {
          id: 21,
          appointmentDate: "2025-11-28",
          timeSlot: "10:30",
          agentName: "Sarah Johnson",
          reason: "Life insurance consultation",
          status: "SCHEDULED"
        }
      ]
    },
    updateConfirmation: {
      text: "Your information has been successfully updated.",
      intent: "UPDATE_CUSTOMER_INFO",
      uiType: "UPDATE_CONFIRMATION_CARD",
      data: {
        email: "newemail@example.com",
        phone: "+1234567890"
      }
    },
    chatMessage: {
      text: "I'm Tyson, your AI insurance assistant. I can help you with agents, policies, and appointments. How can I assist you today?",
      intent: "FAQ",
      uiType: "CHAT_MESSAGE",
      data: null
    },
    unknown: {
      text: "I'm not sure I understood. Could you please rephrase?",
      intent: "UNKNOWN",
      uiType: "CHAT_MESSAGE",
      data: null
    }
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 80,
        right: 20,
        background: 'rgba(0, 0, 0, 0.9)',
        backdropFilter: 'blur(10px)',
        borderRadius: '12px',
        padding: 2,
        border: '1px solid rgba(255, 255, 255, 0.2)',
        maxWidth: '250px',
        zIndex: 9999,
      }}
    >
      <Typography
        variant="caption"
        sx={{
          color: 'rgba(255, 255, 255, 0.7)',
          mb: 1,
          display: 'block',
          textTransform: 'uppercase',
          fontWeight: 600,
        }}
      >
        🧪 Test Responses
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {Object.entries(testResponses).map(([key, response]) => (
          <Button
            key={key}
            size="small"
            variant="outlined"
            onClick={() => onTestResponse(response)}
            sx={{
              color: 'white',
              borderColor: 'rgba(255, 255, 255, 0.3)',
              fontSize: '11px',
              textTransform: 'none',
              '&:hover': {
                borderColor: '#14f4ff',
                background: 'rgba(20, 244, 255, 0.1)',
              },
            }}
          >
            {key}
          </Button>
        ))}
      </Box>
    </Box>
  );
};

export default TestResponsePanel;
