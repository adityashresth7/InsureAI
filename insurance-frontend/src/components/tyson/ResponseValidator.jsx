import React, { useState } from 'react';
import { Box, Typography, TextField, Button } from '@mui/material';

const ResponseValidator = () => {
  const [jsonInput, setJsonInput] = useState('');
  const [validation, setValidation] = useState(null);

  const validateResponse = () => {
    try {
      const response = JSON.parse(jsonInput);
      const errors = [];
      const warnings = [];

      // Check required fields
      if (!response.text) errors.push('Missing required field: text');
      if (!response.intent) errors.push('Missing required field: intent');
      if (!response.uiType) errors.push('Missing required field: uiType');
      if (response.data === undefined) warnings.push('Missing field: data (can be null)');

      // Validate uiType
      const validUiTypes = [
        'AGENT_LIST',
        'POLICY_DETAILS_CARD',
        'APPOINTMENT_SUCCESS_CARD',
        'APPOINTMENT_LIST',
        'UPDATE_CONFIRMATION_CARD',
        'CHAT_MESSAGE'
      ];

      if (response.uiType && !validUiTypes.includes(response.uiType)) {
        warnings.push(`Unknown uiType: "${response.uiType}". Valid types: ${validUiTypes.join(', ')}`);
      }

      // Type-specific validation
      if (response.uiType === 'AGENT_LIST' && !Array.isArray(response.data)) {
        errors.push('AGENT_LIST requires data to be an array');
      }

      if (response.uiType === 'APPOINTMENT_LIST' && !Array.isArray(response.data)) {
        errors.push('APPOINTMENT_LIST requires data to be an array');
      }

      if (response.uiType === 'POLICY_DETAILS_CARD' && (!response.data || typeof response.data !== 'object')) {
        errors.push('POLICY_DETAILS_CARD requires data to be an object');
      }

      setValidation({
        valid: errors.length === 0,
        errors,
        warnings,
        response
      });

    } catch (error) {
      setValidation({
        valid: false,
        errors: [`Invalid JSON: ${error.message}`],
        warnings: [],
        response: null
      });
    }
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 20,
        left: 20,
        background: 'rgba(0, 0, 0, 0.9)',
        backdropFilter: 'blur(10px)',
        borderRadius: '12px',
        padding: 2,
        border: '1px solid rgba(255, 255, 255, 0.2)',
        maxWidth: '400px',
        maxHeight: '500px',
        overflow: 'auto',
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
        🔍 Backend Response Validator
      </Typography>

      <TextField
        multiline
        rows={8}
        fullWidth
        placeholder='Paste backend JSON response here...'
        value={jsonInput}
        onChange={(e) => setJsonInput(e.target.value)}
        sx={{
          mb: 2,
          '& .MuiInputBase-root': {
            color: 'white',
            fontSize: '12px',
            fontFamily: 'monospace',
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(255, 255, 255, 0.3)',
          },
        }}
      />

      <Button
        fullWidth
        variant="contained"
        onClick={validateResponse}
        sx={{
          mb: 2,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        }}
      >
        Validate
      </Button>

      {validation && (
        <Box>
          {validation.valid ? (
            <Box
              sx={{
                background: 'rgba(76, 175, 80, 0.2)',
                border: '1px solid rgba(76, 175, 80, 0.4)',
                borderRadius: '8px',
                padding: 1.5,
                mb: 2,
              }}
            >
              <Typography sx={{ color: '#4caf50', fontSize: '14px', fontWeight: 600 }}>
                ✅ Valid Response
              </Typography>
            </Box>
          ) : (
            <Box
              sx={{
                background: 'rgba(244, 67, 54, 0.2)',
                border: '1px solid rgba(244, 67, 54, 0.4)',
                borderRadius: '8px',
                padding: 1.5,
                mb: 2,
              }}
            >
              <Typography sx={{ color: '#f44336', fontSize: '14px', fontWeight: 600, mb: 1 }}>
                ❌ Invalid Response
              </Typography>
              {validation.errors.map((error, i) => (
                <Typography key={i} sx={{ color: '#f44336', fontSize: '12px', ml: 2 }}>
                  • {error}
                </Typography>
              ))}
            </Box>
          )}

          {validation.warnings.length > 0 && (
            <Box
              sx={{
                background: 'rgba(255, 152, 0, 0.2)',
                border: '1px solid rgba(255, 152, 0, 0.4)',
                borderRadius: '8px',
                padding: 1.5,
                mb: 2,
              }}
            >
              <Typography sx={{ color: '#ff9800', fontSize: '14px', fontWeight: 600, mb: 1 }}>
                ⚠️ Warnings
              </Typography>
              {validation.warnings.map((warning, i) => (
                <Typography key={i} sx={{ color: '#ff9800', fontSize: '12px', ml: 2 }}>
                  • {warning}
                </Typography>
              ))}
            </Box>
          )}

          {validation.response && (
            <Box
              sx={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '8px',
                padding: 1.5,
              }}
            >
              <Typography sx={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px', mb: 1 }}>
                Parsed Response:
              </Typography>
              <pre
                style={{
                  color: 'white',
                  fontSize: '11px',
                  margin: 0,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {JSON.stringify(validation.response, null, 2)}
              </pre>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};

export default ResponseValidator;
