import React, { useRef, useEffect } from 'react';
import {
  Box, Typography, Skeleton,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import StorageIcon from '@mui/icons-material/Storage';
import { highlightNarrative } from '../utils/highlightText';
import DataTable from './DataTable';

const bg = (isDark) => (isDark ? '#1e1e1e' : '#ffffff');
const border = (isDark) => (isDark ? '#2a2a2a' : '#e8e7e2');
const textPrimary = (isDark) => (isDark ? '#ffffff' : '#1a1a1a');
const textSecondary = (isDark) => (isDark ? '#e0e0e0' : '#6b7280');
const subtleBg = (isDark) => (isDark ? '#252525' : '#f8f8f5');
const userBubbleBg = 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)';

// ─── Skeleton loading bubble ─────────────────────────────────────────────────
function SkeletonBubble({ isDark, loadingStep, loadingSteps, loadingPrompt }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* User bubble (echoed prompt) */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Box
          sx={{
            background: userBubbleBg,
            color: '#ffffff',
            padding: '7px 12px',
            borderRadius: '14px 14px 3px 14px',
            maxWidth: '80%',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
        >
          <Typography sx={{ fontWeight: 500, fontSize: '12px', lineHeight: 1.5 }}>
            {loadingPrompt}
          </Typography>
        </Box>
      </Box>

      {/* AI loading bubble */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-start', gap: '7px' }}>
        {/* Avatar with pulse */}
        <Box
          sx={{
            width: '20px',
            height: '20px',
            borderRadius: '5px',
            background: 'linear-gradient(135deg, #334155, #475569)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginTop: '2px',
            animation: 'pulse 1.5s ease-in-out infinite',
            '@keyframes pulse': {
              '0%, 100%': { opacity: 1 },
              '50%': { opacity: 0.5 },
            },
          }}
        >
          <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '8px' }}>P+</Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: subtleBg(isDark),
            border: `1px solid ${border(isDark)}`,
            padding: '12px 14px',
            borderRadius: '3px 14px 14px 14px',
            maxWidth: '88%',
            minWidth: '260px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          {/* Step-by-step progress */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {loadingSteps.map((step, i) => {
              const done = i < loadingStep;
              const active = i === loadingStep;
              return (
                <Box
                  key={i}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                    opacity: done ? 0.5 : active ? 1 : 0.25,
                    transition: 'opacity 0.4s ease',
                  }}
                >
                  {done ? (
                    <CheckCircleIcon sx={{ fontSize: '12px', color: '#22c55e' }} />
                  ) : active ? (
                    <StorageIcon
                      sx={{
                        fontSize: '12px',
                        color: '#3b82f6',
                        animation: 'spin 1s linear infinite',
                        '@keyframes spin': { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
                      }}
                    />
                  ) : (
                    <RadioButtonUncheckedIcon sx={{ fontSize: '12px', color: textSecondary(isDark) }} />
                  )}
                  <Typography
                    sx={{
                      fontSize: '11px',
                      color: active ? textPrimary(isDark) : textSecondary(isDark),
                      fontWeight: active ? 600 : 400,
                    }}
                  >
                    {step}
                  </Typography>
                  {active && (
                    <Box sx={{ display: 'flex', gap: '3px', ml: 'auto' }}>
                      {[0, 1, 2].map(d => (
                        <Box
                          key={d}
                          sx={{
                            width: '4px', height: '4px', borderRadius: '50%',
                            backgroundColor: '#3b82f6',
                            animation: 'bounce 1.2s ease-in-out infinite',
                            animationDelay: `${d * 0.2}s`,
                            '@keyframes bounce': {
                              '0%, 100%': { transform: 'translateY(0)' },
                              '50%': { transform: 'translateY(-4px)' },
                            },
                          }}
                        />
                      ))}
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>

          {/* Skeleton content preview */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '6px', mt: '4px' }}>
            <Skeleton
              variant="text"
              width="90%"
              height={10}
              sx={{ backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)', borderRadius: '4px' }}
            />
            <Skeleton
              variant="text"
              width="75%"
              height={10}
              sx={{ backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)', borderRadius: '4px' }}
            />
            <Skeleton
              variant="text"
              width="85%"
              height={10}
              sx={{ backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)', borderRadius: '4px' }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

// ─── Message bubble ───────────────────────────────────────────────────────────
function MessageBubble({ msg, idx, isDark, onMessageClick }) {
  return (
    <Box
      onClick={() => onMessageClick && onMessageClick(msg)}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        cursor: onMessageClick ? 'pointer' : 'default',
        padding: '8px',
        margin: '-8px',
        borderRadius: '8px',
        transition: 'background-color 0.2s ease',
        '&:hover': onMessageClick ? {
          backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'
        } : {}
      }}
    >
      {/* User bubble */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Box
          sx={{
            background: userBubbleBg,
            color: '#ffffff',
            padding: '7px 12px',
            borderRadius: '14px 14px 3px 14px',
            maxWidth: '80%',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
        >
          <Typography sx={{ fontWeight: 500, fontSize: '12px', lineHeight: 1.5 }}>
            {msg.prompt}
          </Typography>
        </Box>
      </Box>

      {/* AI response */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-start', gap: '7px' }}>
        <Box
          sx={{
            width: '20px',
            height: '20px',
            borderRadius: '5px',
            background: 'linear-gradient(135deg, #334155, #475569)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginTop: '2px',
          }}
        >
          <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '8px' }}>P+</Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: subtleBg(isDark),
            border: `1px solid ${border(isDark)}`,
            padding: '10px 12px',
            borderRadius: '3px 14px 14px 14px',
            maxWidth: '88%',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <Typography sx={{ color: textPrimary(isDark), fontSize: '12px', lineHeight: 1.6 }}>
            {highlightNarrative(msg.narrative, isDark)}
          </Typography>

          {msg.showTableInChat && msg.tableData && (
            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: '#475569',
                  display: 'block',
                  marginBottom: '5px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  fontSize: '9px',
                }}
              >
                Data Summary
              </Typography>
              <DataTable
                headers={msg.tableData.headers}
                rows={msg.tableData.rows}
                isDark={isDark}
                headerBg={isDark ? '#2a2a2a' : '#f5f5f0'}
                headerColor={textSecondary(isDark)}
              />
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}

// ─── ConversationPanel ────────────────────────────────────────────────────────
export default function ConversationPanel({
  messages,
  isDark,
  onMessageClick,
  isLoading,
  loadingStep,
  loadingSteps,
  loadingPrompt,
}) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const isEmpty = messages.length === 0 && !isLoading;

  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Panel Header */}
      <Box
        sx={{
          padding: '10px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          backgroundColor: subtleBg(isDark),
          flexShrink: 0,
        }}
      >
        <AutoAwesomeIcon sx={{ fontSize: '12px', color: '#475569' }} />
        <Typography sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '11px', letterSpacing: '0.3px' }}>
          Conversation
        </Typography>
        {isLoading && (
          <Box
            sx={{
              ml: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            {[0, 1, 2].map(d => (
              <Box
                key={d}
                sx={{
                  width: '4px',
                  height: '4px',
                  borderRadius: '50%',
                  backgroundColor: '#3b82f6',
                  animation: 'bounce 1.2s ease-in-out infinite',
                  animationDelay: `${d * 0.2}s`,
                }}
              />
            ))}
          </Box>
        )}
      </Box>

      {/* Chat Messages */}
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          padding: '14px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        {isEmpty ? (
          <Box sx={{ margin: 'auto', textAlign: 'center', maxWidth: '260px', padding: '28px 16px' }}>
            <Box
              sx={{
                width: '36px', height: '36px', borderRadius: '9px',
                background: 'linear-gradient(135deg, #334155, #475569)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 12px', boxShadow: '0 3px 12px rgba(0,0,0,0.1)',
              }}
            >
              <Typography sx={{ color: '#fff', fontSize: '15px' }}>✦</Typography>
            </Box>
            <Typography sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '13px', marginBottom: '4px' }}>
              How can I help you today?
            </Typography>
            <Typography sx={{ color: textSecondary(isDark), fontSize: '12px', lineHeight: 1.55 }}>
              Select a suggested question or type your own to generate narrative insights and visual analytics.
            </Typography>
          </Box>
        ) : (
          <>
            {messages.map((msg, idx) => (
              <MessageBubble
                key={msg.id || idx}
                msg={msg}
                idx={idx}
                isDark={isDark}
                onMessageClick={onMessageClick}
              />
            ))}
            {isLoading && (
              <SkeletonBubble
                isDark={isDark}
                loadingStep={loadingStep}
                loadingSteps={loadingSteps}
                loadingPrompt={loadingPrompt}
              />
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </Box>
    </Box>
  );
}
