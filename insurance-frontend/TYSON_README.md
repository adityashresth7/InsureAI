# Tyson – AI Assistant Integration

## Overview

Tyson is an AI-powered voice assistant integrated into the InsureAI application. It provides voice-based interaction for insurance-related queries, agent information, policy details, and appointment management.

## Features

### 1. **Voice Recording & Processing**
- Click-to-record voice input
- WebM audio format capture
- Real-time audio streaming to backend
- Visual feedback during recording

### 2. **Cosmic/Space Theme UI**
- Deep purple and navy gradient background
- Animated star field with twinkling effects
- Nebula-like gradient blobs
- Glassmorphism cards with backdrop blur
- Glowing borders and neon effects

### 3. **Multiple UI Response Types**

#### A. Agent List (`AGENT_LIST`)
- Grid layout of available agents
- Shows: name, specialization, location, availability, email
- Hover effects with tilt animation
- Color-coded availability status

#### B. Policy Details (`POLICY_DETAILS_CARD`)
- Large detailed policy card
- Premium and coverage amount display
- Coverage summary with benefits
- Status badges
- Glass-morphism styling

#### C. Appointment Success (`APPOINTMENT_SUCCESS_CARD`)
- Celebration animation with particles
- Date, time, and agent details
- Success confirmation with glowing effects
- Pulse animation on load

#### D. Appointment List (`APPOINTMENT_LIST`)
- Scrollable list of appointments
- Status-based color coding
- Date, time, agent, and reason display
- Hover effects for better UX

#### E. Update Confirmation (`UPDATE_CONFIRMATION_CARD`)
- Simple confirmation card
- Check icon with success styling
- Display of updated fields

#### F. Chat Message (`CHAT_MESSAGE`)
- Default fallback for general responses
- Tyson avatar with gradient background
- Message bubble with glassmorphism

## Architecture

### File Structure

```
src/
├── components/
│   ├── TysonFloatingButton.jsx      # Fixed button on main pages
│   ├── ProtectedPageLayout.jsx      # Layout wrapper with Tyson button
│   └── tyson/
│       ├── CosmicBackground.jsx     # Animated star field & nebula
│       ├── VoiceController.jsx      # Mic recording UI & logic
│       ├── ConversationArea.jsx     # Message display area
│       ├── MessageRenderer.jsx      # Routes messages to correct card
│       └── cards/
│           ├── AgentListCard.jsx
│           ├── PolicyDetailsCard.jsx
│           ├── AppointmentSuccessCard.jsx
│           ├── AppointmentListCard.jsx
│           ├── UpdateConfirmationCard.jsx
│           ├── ChatMessageCard.jsx
│           └── UserMessageCard.jsx
└── pages/
    └── TysonPage.jsx                # Main Tyson page component
```

### Authentication Flow

1. User logs into main app → JWT stored in `localStorage` with key `token`
2. User clicks "Tyson – AI Assistant" button → opens `/tyson` in new tab
3. `/tyson` route checks for JWT in localStorage
4. If token exists → show Tyson interface
5. If no token → redirect to `/login`

### Voice Recording Flow

1. User clicks mic button → request microphone permission
2. Start `MediaRecorder` → capture audio chunks
3. User clicks stop → stop recording
4. Create audio Blob → send to backend
5. Display user message in conversation
6. Receive backend response → parse and render appropriate UI

### API Integration

**Endpoint:** `POST http://localhost:8080/api/tyson/voice`

**Request Format:**
```javascript
FormData {
  audio: Blob (audio/webm)
}

Headers {
  Authorization: Bearer <JWT_TOKEN>
}
```

**Response Format:**
```typescript
{
  text: string;              // Response text to display
  intent: string;            // Detected user intent
  uiType: string;            // UI component to render
  data: any;                 // Payload for the UI component
}
```

### UI Type Mapping

| uiType | Component | Data Type |
|--------|-----------|-----------|
| `AGENT_LIST` | AgentListCard | Agent[] |
| `POLICY_DETAILS_CARD` | PolicyDetailsCard | Policy |
| `APPOINTMENT_SUCCESS_CARD` | AppointmentSuccessCard | Appointment |
| `APPOINTMENT_LIST` | AppointmentListCard | Appointment[] |
| `UPDATE_CONFIRMATION_CARD` | UpdateConfirmationCard | any |
| `CHAT_MESSAGE` | ChatMessageCard | null |

## Usage

### For End Users

1. **Access Tyson:**
   - Log into the main application
   - Look for the "Tyson – AI Assistant" button at bottom-right
   - Click to open Tyson in a new tab

2. **Voice Interaction:**
   - Click the microphone button
   - Speak your question clearly
   - Click again to stop recording
   - Wait for Tyson's response

3. **Sample Questions:**
   - "Show me available agents"
   - "What are my policy details?"
   - "Book an appointment with an agent"
   - "Show my appointments"
   - "Update my information"

### For Developers

#### Adding a New UI Type

1. **Create Card Component:**
```jsx
// src/components/tyson/cards/MyNewCard.jsx
import React from 'react';
import { Box, Typography } from '@mui/material';

const MyNewCard = ({ text, data }) => {
  return (
    <Box sx={{ /* cosmic styling */ }}>
      {/* Your UI */}
    </Box>
  );
};

export default MyNewCard;
```

2. **Update MessageRenderer:**
```jsx
// src/components/tyson/MessageRenderer.jsx
import MyNewCard from './cards/MyNewCard';

// Add case in switch statement
case 'MY_NEW_UI_TYPE':
  return <MyNewCard text={text} data={payload} />;
```

3. **Backend should return:**
```json
{
  "text": "...",
  "intent": "...",
  "uiType": "MY_NEW_UI_TYPE",
  "data": { /* your data */ }
}
```

#### Customizing Cosmic Theme

Edit `CosmicBackground.jsx`:
- Adjust star count, size, and twinkle speed
- Modify nebula blob colors and positions
- Change gradient colors and animations

#### Modifying Voice Settings

Edit `VoiceController.jsx`:
- Change audio format (currently `audio/webm`)
- Add audio quality settings
- Implement push-to-talk vs toggle recording

## Styling Guide

### Color Palette

- **Primary Gradient:** `#667eea → #764ba2 → #14f4ff`
- **Background:** `#050816 → #1a1033 → #0a0e27`
- **Nebula Teal:** `#14f4ff`
- **Nebula Magenta:** `#ff2e93`
- **Nebula Violet:** `#7b61ff`

### Glassmorphism Style

```jsx
sx={{
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(18px)',
  borderRadius: '24px',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
}}
```

## Environment Variables

```env
VITE_API_URL=http://localhost:8080
```

## Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari (requires HTTPS for microphone)
- ⚠️ Older browsers may not support MediaRecorder API

## Security Considerations

1. **JWT Token Sharing:** Same-origin policy allows localStorage sharing
2. **HTTPS Required:** Microphone access requires secure context in production
3. **CORS:** Backend must allow requests from frontend origin
4. **Token Expiry:** Handles 401/403 with auto-logout

## Performance Optimizations

1. **Lazy Loading:** Consider code-splitting Tyson page
2. **Audio Compression:** Backend should handle audio optimization
3. **Message Virtualization:** For long conversations (future enhancement)
4. **Canvas Animation:** Optimized star rendering with requestAnimationFrame

## Known Limitations

1. **Voice-only Input:** No text input fallback (by design)
2. **Browser Permission:** Requires microphone access grant
3. **Audio Format:** Currently only WebM (browser-dependent)
4. **Single Session:** Each tab creates independent session

## Future Enhancements

- [ ] Voice output (TTS) for Tyson responses
- [ ] Conversation history persistence
- [ ] Multiple language support
- [ ] Keyboard shortcuts for mic control
- [ ] Audio playback before sending
- [ ] Conversation export/download
- [ ] Dark/light cosmic theme toggle
- [ ] Custom avatar selection

## Troubleshooting

### Mic Not Working
- Check browser permissions
- Ensure HTTPS in production
- Verify MediaRecorder support

### Tyson Button Not Showing
- Verify user is logged in
- Check ProtectedPageLayout is wrapping page
- Inspect console for errors

### API Errors
- Verify backend is running on port 8080
- Check JWT token is valid
- Inspect network tab for request details
- Ensure CORS is configured

### Blank Tyson Page
- Check JWT exists in localStorage
- Verify redirect to login works
- Check browser console for errors

## Support

For issues or questions, contact the development team or create an issue in the repository.

---

**Built with:** React, Material-UI, Vite, Web Audio API
**Version:** 1.0.0
**Last Updated:** November 20, 2025
