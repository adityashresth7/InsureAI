# Tyson Debugging Guide

## Current Issue: Getting Generic "I'm not sure I understood" Response

### Why This Happens

The backend is likely returning a response, but the `uiType` might not be matching what the frontend expects, or the backend might actually be returning that generic message.

### How to Debug

#### 1. Check Browser Console

Open the browser console (F12) and look for these logs:

```
🎙️ Sending audio to Tyson...
Audio blob size: XXXX bytes
API URL: http://localhost:8080/api/tyson/voice
Response status: 200
✅ Tyson Response: { ... }
  - Text: ...
  - Intent: ...
  - UI Type: ...
  - Data: ...
📥 Handling Tyson Response: { ... }
💬 New message to display: { ... }
```

#### 2. What to Look For

**If you see this:**
```
✅ Tyson Response: {
  text: "I'm not sure I understood. Could you please rephrase?",
  intent: "UNKNOWN",
  uiType: "CHAT_MESSAGE",
  data: null
}
```

**This means:** The backend IS processing the audio but cannot understand it.

**Possible causes:**
- Audio quality is too low
- Backend speech-to-text is not working
- Backend is not configured to handle voice input
- Audio format not supported by backend

**If you see this:**
```
Response status: 404
or
Response status: 500
or
❌ Error sending audio: ...
```

**This means:** The backend endpoint is not working or not found.

**Possible causes:**
- Backend not running
- Wrong API URL
- Endpoint not implemented
- CORS issue

#### 3. Using the Test Panel

I've added a **Test Response Panel** in the top-right corner of the Tyson page.

**How to use it:**
1. Open Tyson page
2. Look for the "🧪 TEST RESPONSES" panel on the top-right
3. Click any button to simulate a backend response
4. This bypasses the backend entirely - perfect for testing UI

**Test buttons available:**
- `agentList` - Shows agent cards
- `policyDetails` - Shows policy card
- `appointmentSuccess` - Shows success with celebration
- `appointmentList` - Shows appointment list
- `updateConfirmation` - Shows update confirmation
- `chatMessage` - Shows chat bubble
- `unknown` - Shows the generic message you're seeing

#### 4. Backend Response Contract

Your backend **MUST** return this exact structure:

```json
{
  "text": "Response text to display",
  "intent": "SHOW_AVAILABLE_AGENTS",
  "uiType": "AGENT_LIST",
  "data": [ /* array or object */ ]
}
```

**Valid uiType values:**
- `AGENT_LIST`
- `POLICY_DETAILS_CARD`
- `APPOINTMENT_SUCCESS_CARD`
- `APPOINTMENT_LIST`
- `UPDATE_CONFIRMATION_CARD`
- `CHAT_MESSAGE`

**If backend returns different uiType**, the frontend will default to `CHAT_MESSAGE`.

#### 5. Check Network Tab

1. Open DevTools → Network tab
2. Record a voice message
3. Look for the request to `/api/tyson/voice`
4. Check:
   - Request Headers (should have `Authorization: Bearer ...`)
   - Request Payload (should show `audio: (binary)`)
   - Response (should be JSON with text, intent, uiType, data)

#### 6. Common Backend Issues

**Issue 1: Backend returns plain text instead of JSON**
```
Response: "I'm not sure I understood. Could you please rephrase?"
```
**Fix:** Backend must return JSON object, not plain string

**Issue 2: Backend returns wrong structure**
```json
{
  "message": "...",
  "type": "..."
}
```
**Fix:** Must match exact field names: `text`, `intent`, `uiType`, `data`

**Issue 3: Audio not being processed**
- Check backend logs
- Verify audio/webm is supported
- Check if field name is exactly `audio`
- Verify multipart/form-data is being parsed

#### 7. Testing Without Backend

To test the frontend UI without backend:

1. Go to Tyson page
2. Use the Test Response Panel buttons
3. Each button simulates a different backend response
4. Verify all UI types render correctly

**If Test Panel works but voice doesn't:**
→ The issue is definitely in the backend

**If Test Panel also doesn't work:**
→ There's a frontend rendering issue

#### 8. Quick Fixes

**Fix 1: Check if backend is running**
```powershell
# Test backend health
curl http://localhost:8080/api/health
```

**Fix 2: Check CORS**
Backend must allow:
- Origin: `http://localhost:5173`
- Headers: `Authorization`
- Methods: `POST`

**Fix 3: Verify JWT token**
```javascript
// In browser console
localStorage.getItem('token')
```
Should return a valid JWT token

**Fix 4: Test with mock response**
In `VoiceController.jsx`, temporarily replace `sendAudioToTyson` with:

```javascript
const sendAudioToTyson = async (audioBlob) => {
  setIsProcessing(true);
  
  // Mock response for testing
  setTimeout(() => {
    onResponse({
      text: "Here are the available agents:",
      intent: "SHOW_AVAILABLE_AGENTS",
      uiType: "AGENT_LIST",
      data: [
        {
          id: 1,
          name: "Test Agent",
          specialization: "Health",
          availability: "AVAILABLE",
          location: "Test City",
          email: "test@test.com"
        }
      ]
    });
    setIsProcessing(false);
  }, 1000);
};
```

#### 9. Backend Checklist

Ensure your Spring Boot backend has:

- [ ] Endpoint: `POST /api/tyson/voice`
- [ ] Accepts: `multipart/form-data`
- [ ] Field name: `audio`
- [ ] Returns: JSON with `text`, `intent`, `uiType`, `data`
- [ ] Validates JWT token
- [ ] CORS configured for localhost:5173
- [ ] Speech-to-text processing working
- [ ] Intent recognition working
- [ ] Returns appropriate uiType based on intent

#### 10. Next Steps

1. **Open browser console** and record a message
2. **Check the logs** - what does the backend actually return?
3. **Try the test panel** - does the UI work with mock data?
4. **Share the console logs** - I can help diagnose the issue

---

## Example Console Output (What You Should See)

### Successful Request:
```
🎙️ Sending audio to Tyson...
Audio blob size: 45823 bytes
API URL: http://localhost:8080/api/tyson/voice
Response status: 200
✅ Tyson Response: {
  text: "Here are the available agents in your area:",
  intent: "SHOW_AVAILABLE_AGENTS",
  uiType: "AGENT_LIST",
  data: [...]
}
  - Text: Here are the available agents in your area:
  - Intent: SHOW_AVAILABLE_AGENTS
  - UI Type: AGENT_LIST
  - Data: (3) [{...}, {...}, {...}]
📥 Handling Tyson Response: {...}
💬 New message to display: {...}
```

### Failed Request:
```
🎙️ Sending audio to Tyson...
Audio blob size: 45823 bytes
API URL: http://localhost:8080/api/tyson/voice
Response status: 500
Error response: Internal Server Error
❌ Error sending audio: Internal Server Error
```

---

**To remove the test panel in production**, simply delete this line from `TysonPage.jsx`:
```jsx
<TestResponsePanel onTestResponse={handleTysonResponse} />
```
