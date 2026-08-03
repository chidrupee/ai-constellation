import React, { useState } from 'react';
import { Box, Typography, TextField, IconButton, Chip } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

const bg = (isDark) => (isDark ? '#1e1e1e' : '#ffffff');
const border = (isDark) => (isDark ? '#2a2a2a' : '#e8e7e2');
const textPrimary = (isDark) => (isDark ? '#ffffff' : '#1a1a1a');
const textSecondary = (isDark) => (isDark ? '#e0e0e0' : '#6b7280');
const subtleBg = (isDark) => (isDark ? '#252525' : '#f8f8f5');

const suggestedPrompts = [
  {
    id: 'sample-q1',
    label: 'Revenue by region',
    prompt: 'What is the quarterly revenue performance by region in 2025?',
  },
  {
    id: 'sample-q2',
    label: 'MAU growth',
    prompt: 'Show the monthly active user (MAU) growth over the last 12 months.',
  },
  {
    id: 'sample-q3',
    label: 'Adoption vs churn',
    prompt: 'Compare product adoption vs customer churn risk across customer segments.',
  },
];

export default function QuestionInput({ onSendCustom, isDark, disabled }) {
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (!inputValue.trim() || disabled) return;
    onSendCustom(inputValue.trim());
    setInputValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const canSend = inputValue.trim().length > 0;

  return (
    <Box
      sx={{
        backgroundColor: bg(isDark),
        borderRadius: '12px',
        border: `1px solid ${border(isDark)}`,
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      {/* Suggested questions */}
      <Box
        sx={{
          padding: '7px 10px',
          borderBottom: 'none',
        }}
      >
        <Typography
          sx={{
            color: textSecondary(isDark),
            fontWeight: 600,
            fontSize: '9px',
            textTransform: 'uppercase',
            letterSpacing: '0.6px',
            display: 'block',
            marginBottom: '5px',
          }}
        >
          Suggested
        </Typography>
        <Box sx={{ display: 'flex', gap: '5px', overflowX: 'auto', paddingBottom: '1px', '&::-webkit-scrollbar': { height: '2px' } }}>
          {suggestedPrompts.map((q) => (
            <Chip
              key={q.id}
              label={q.label}
              disabled={disabled}
              onClick={() => !disabled && onSendCustom(q.prompt)}
              size="small"
              sx={{
                backgroundColor: subtleBg(isDark),
                color: textPrimary(isDark),
                fontWeight: 500,
                fontSize: '11px',
                borderRadius: '5px',
                border: `1px solid ${border(isDark)}`,
                height: '20px',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                cursor: 'pointer',
                '& .MuiChip-label': { padding: '0 7px' },
                '&:hover': {
                  background: 'linear-gradient(90deg, rgba(51,65,85,0.1), rgba(71,85,105,0.1))',
                  borderColor: '#475569',
                  color: '#475569',
                },
                transition: 'all 0.15s ease',
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Input area */}
      <Box sx={{ padding: '7px 10px', display: 'flex', alignItems: 'flex-end', gap: '6px' }}>
        <TextField
          fullWidth
          multiline
          maxRows={3}
          disabled={disabled}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Constellation anything…"
          variant="standard"
          InputProps={{
            disableUnderline: true,
            sx: {
              fontSize: '12px',
              color: textPrimary(isDark),
              lineHeight: 1.5,
              '&::before': { borderBottom: 'none !important' },
              '&::after': { borderBottom: 'none !important' },
              '& textarea::placeholder': { color: textSecondary(isDark), opacity: 1 },
              '& textarea': { paddingTop: '1px' },
            },
          }}
        />
        <IconButton
          onClick={handleSend}
          disabled={disabled || !canSend}
          sx={{
            width: '26px',
            height: '26px',
            borderRadius: '6px',
            flexShrink: 0,
            background: canSend
              ? 'linear-gradient(135deg, #334155 0%, #475569 100%)'
              : isDark ? '#2a2a2a' : '#f0f0ec',
            color: canSend ? '#ffffff' : textSecondary(isDark),
            border: `1px solid ${canSend ? 'transparent' : border(isDark)}`,
            boxShadow: canSend ? '0 2px 8px rgba(0,0,0,0.15)' : 'none',
            '&:hover': {
              background: canSend
                ? 'linear-gradient(135deg, #475569 0%, #64748b 100%)'
                : undefined,
              transform: canSend ? 'translateY(-1px)' : undefined,
            },
            '&.Mui-disabled': { color: textSecondary(isDark) },
            transition: 'all 0.15s ease',
          }}
        >
          <ArrowUpwardIcon sx={{ fontSize: '13px' }} />
        </IconButton>
      </Box>
    </Box>
  );
}
