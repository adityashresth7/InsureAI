import React from 'react';
import { Box } from '@mui/material';
import AgentListCard from './cards/AgentListCard';
import PolicyDetailsCard from './cards/PolicyDetailsCard';
import AppointmentSuccessCard from './cards/AppointmentSuccessCard';
import AppointmentListCard from './cards/AppointmentListCard';
import UpdateConfirmationCard from './cards/UpdateConfirmationCard';
import ChatMessageCard from './cards/ChatMessageCard';
import UserMessageCard from './cards/UserMessageCard';

const MessageRenderer = ({ message }) => {
  const { from, uiType, text, payload } = message;

  // User message
  if (from === 'user') {
    return <UserMessageCard text={text} />;
  }

  // Tyson responses based on uiType
  switch (uiType) {
    case 'AGENT_LIST':
      return <AgentListCard text={text} agents={payload} />;

    case 'POLICY_DETAILS_CARD':
      return <PolicyDetailsCard text={text} policy={payload} />;

    case 'APPOINTMENT_SUCCESS_CARD':
      return <AppointmentSuccessCard text={text} appointment={payload} />;

    case 'APPOINTMENT_LIST':
      return <AppointmentListCard text={text} appointments={payload} />;

    case 'UPDATE_CONFIRMATION_CARD':
      return <UpdateConfirmationCard text={text} data={payload} />;

    case 'CHAT_MESSAGE':
    default:
      return <ChatMessageCard text={text} />;
  }
};

export default MessageRenderer;
