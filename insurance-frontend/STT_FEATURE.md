# Speech-to-Text (STT) Feature

## Overview

Tyson now includes real-time Speech-to-Text transcription using the Web Speech API. When you record a voice message, your speech is transcribed in real-time and displayed both during recording and in the conversation history.

## Features

### ✅ What's New

1. **Real-time Transcription**
   - Speech is converted to text as you speak
   - Live transcript display while recording
   - Text appears in the conversation history instead of "🎙 Voice message"

2. **Visual Feedback**
   - Live transcript shown in a glowing cyan box while recording
   - Transcript updates in real-time as you speak
   - Final transcript saved in conversation history

3. **Browser Compatibility**
   - Works in Chrome, Edge, and Safari
   - Falls back gracefully in unsupported browsers
   - Warning shown if STT not available

## How It Works

### Technical Details

**Web Speech API Integration:**
```javascript
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = true;
recognition.interimResults = true;
recognition.lang = 'en-US';
```

**Dual Recording:**
- MediaRecorder captures audio for backend processing
- SpeechRecognition transcribes speech for frontend display
- Both run simultaneously when you record

### User Flow

1. **Click Mic** → Both audio recording and STT start
2. **Speak** → See your words transcribed in real-time
3. **Click Stop** → Recording ends, transcript saved
4. **Message Sent** → Shows transcribed text instead of generic "Voice message"

## Browser Support

| Browser | STT Support | Notes |
|---------|-------------|-------|
| Chrome | ✅ Full | Best support |
| Edge | ✅ Full | Chrome engine |
| Safari | ✅ Full | Webkit implementation |
| Firefox | ❌ Limited | No Web Speech API |
| Opera | ✅ Full | Chrome engine |

## UI Changes

### Before:
```
User: 🎙 Voice message
Tyson: Here are the available agents...
```

### After:
```
User: Show me all available health insurance agents
Tyson: Here are the available agents...
```

### Live Recording Display:
While recording, a cyan box appears showing:
```
┌─────────────────────────────────────┐
│ "Show me all available health..."  │
└─────────────────────────────────────┘
```

## Configuration

### Language Support
Default: English (en-US)

To change language, modify `VoiceController.jsx`:
```javascript
recognition.lang = 'en-US'; // Change to your language code
```

**Supported languages:**
- `en-US` - English (US)
- `en-GB` - English (UK)
- `es-ES` - Spanish
- `fr-FR` - French
- `de-DE` - German
- `hi-IN` - Hindi
- And many more...

### Customization Options

**Continuous Recognition:**
```javascript
recognition.continuous = true; // Keep listening until stopped
```

**Interim Results:**
```javascript
recognition.interimResults = true; // Show partial results while speaking
```

**Max Alternatives:**
```javascript
recognition.maxAlternatives = 1; // Number of alternative transcriptions
```

## Error Handling

### Common Errors

**1. "no-speech"**
- User didn't speak
- Microphone picking up no audio
- Handled silently (no error shown)

**2. "audio-capture"**
- Microphone not available
- Permission denied
- Shows error toast

**3. "not-allowed"**
- User denied microphone permission
- Shows permission error

**4. "network"**
- Internet connection required for STT
- Shows network error

### Fallback Behavior

If Web Speech API is not supported:
- Recording still works (audio sent to backend)
- Shows "Voice message" instead of transcript
- Warning message displayed in UI
- No errors thrown

## Advantages

### User Experience
- ✅ Better conversation context
- ✅ Verify what was said before sending
- ✅ Real-time feedback
- ✅ More natural conversation flow

### Developer Benefits
- ✅ No backend STT needed for display
- ✅ Free (uses browser API)
- ✅ Low latency
- ✅ Works offline (in supported browsers)

### Debugging Benefits
- ✅ See exactly what was transcribed
- ✅ Compare frontend vs backend transcription
- ✅ Better error tracking

## Limitations

1. **Internet Required** (in most browsers)
   - Chrome/Edge send audio to Google servers
   - Safari may work offline

2. **Privacy Concerns**
   - Audio sent to browser vendor's servers
   - Not completely private

3. **Accuracy**
   - Depends on accent, background noise
   - May not be 100% accurate
   - Better with clear speech

4. **Browser Dependency**
   - Not available in all browsers
   - Different implementations across browsers

## Future Enhancements

- [ ] Language selection dropdown
- [ ] Accent/dialect selection
- [ ] Confidence score display
- [ ] Edit transcript before sending
- [ ] Voice commands (e.g., "delete last word")
- [ ] Offline STT support
- [ ] Custom vocabulary/terms

## Troubleshooting

### STT Not Working

**Check Browser:**
```javascript
// In browser console
console.log('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);
// Should return true
```

**Check Permissions:**
- Browser must have microphone access
- HTTPS required in production (not localhost)

**Check Language:**
- Ensure language code is valid
- Check browser's supported languages

### Transcript Not Appearing

**Common Causes:**
1. Speaking too quietly
2. Too much background noise
3. Internet connection lost
4. Browser not supported

**Debug Steps:**
1. Check browser console for errors
2. Look for 🎤 emoji in console logs
3. Test in Chrome (best support)
4. Check network connection

### Partial Transcripts

**Issue:** Only seeing first few words

**Solution:**
```javascript
recognition.continuous = true; // Must be true
recognition.interimResults = true; // Must be true
```

## Code Reference

### Key Files Modified

1. **VoiceController.jsx**
   - Added SpeechRecognition integration
   - Live transcript state management
   - Transcript display UI

2. **TysonPage.jsx**
   - Updated `handleUserMessage` to accept transcript
   - Pass transcribed text to message

### Key Functions

**Start Recognition:**
```javascript
recognition.start();
```

**Stop Recognition:**
```javascript
recognition.stop();
```

**Get Results:**
```javascript
recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  setTranscript(transcript);
};
```

## Performance

- **Latency:** ~100-500ms for interim results
- **Accuracy:** 85-95% (varies with conditions)
- **CPU Usage:** Minimal (browser handles processing)
- **Network:** Small data packets sent to STT service

---

**Version:** 1.0.0
**Last Updated:** November 20, 2025
**Author:** Tyson Development Team
