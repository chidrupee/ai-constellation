import React, { useRef, useEffect } from 'react';
import {
  Box, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { highlightNarrative } from '../utils/highlightText';

const bg = (isDark) => (isDark ? '#1e1e1e' : '#ffffff');
const border = (isDark) => (isDark ? '#2a2a2a' : '#e8e7e2');
const textPrimary = (isDark) => (isDark ? '#ffffff' : '#1a1a1a');
const textSecondary = (isDark) => (isDark ? '#e0e0e0' : '#6b7280');
const subtleBg = (isDark) => (isDark ? '#252525' : '#f8f8f5');
const userBubbleBg = 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)';

export default function ConversationPanel({ messages, isDark }) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Panel Header */}
      <Box
        sx={{
          padding: '10px 12px',
          borderBottom: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          backgroundColor: subtleBg(isDark),
          flexShrink: 0,
        }}
      >
        <AutoAwesomeIcon sx={{ fontSize: '12px', color: '#475569' }} />
        <Typography
          sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '11px', letterSpacing: '0.3px' }}
        >
          Conversation
        </Typography>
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
        {messages.length === 0 ? (
          <Box
            sx={{
              margin: 'auto',
              textAlign: 'center',
              maxWidth: '260px',
              padding: '28px 16px',
            }}
          >
            <Box
              sx={{
                width: '36px',
                height: '36px',
                borderRadius: '9px',
                background: 'linear-gradient(135deg, #334155, #475569)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
                boxShadow: '0 3px 12px rgba(0,0,0,0.1)',
              }}
            >
              <Typography sx={{ color: '#fff', fontSize: '15px' }}>✦</Typography>
            </Box>
            <Typography
              sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '13px', marginBottom: '4px' }}
            >
              How can I help you today?
            </Typography>
            <Typography
              sx={{ color: textSecondary(isDark), fontSize: '12px', lineHeight: 1.55 }}
            >
              Select a suggested question or type your own to generate narrative insights and visual analytics.
            </Typography>
          </Box>
        ) : (
          messages.map((msg, idx) => (
            <Box key={idx} sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* User bubble — right aligned */}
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

              {/* AI response — left aligned */}
              <Box sx={{ display: 'flex', justifyContent: 'flex-start', gap: '7px' }}>
                {/* Avatar */}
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
                  <Typography
                    sx={{ color: textPrimary(isDark), fontSize: '12px', lineHeight: 1.6 }}
                  >
                    {highlightNarrative(msg.narrative, isDark)}
                  </Typography>

                  {/* Inline table if enabled */}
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
                      <TableContainer
                        component={Paper}
                        sx={{
                          border: `1px solid ${border(isDark)}`,
                          borderRadius: '8px',
                          overflow: 'hidden',
                          backgroundColor: bg(isDark),
                        }}
                      >
                        <Table size="small">
                          <TableHead sx={{ backgroundColor: isDark ? '#2a2a2a' : '#f5f5f0' }}>
                            <TableRow>
                              {msg.tableData.headers.map((h, i) => (
                                <TableCell
                                  key={i}
                                  sx={{ fontWeight: 700, fontSize: '11px', color: textSecondary(isDark), padding: '8px 10px' }}
                                >
                                  {h}
                                </TableCell>
                              ))}
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {msg.tableData.rows.map((row, rIdx) => (
                              <TableRow
                                key={rIdx}
                                sx={{
                                  '&:last-child td': { border: 0 },
                                  '&:nth-of-type(even)': { backgroundColor: isDark ? '#252525' : '#f9f9f6' },
                                }}
                              >
                                {row.map((cell, cIdx) => (
                                  <TableCell
                                    key={cIdx}
                                    sx={{
                                  fontSize: '12px', padding: '8px 10px', color: textPrimary(isDark), border: 'none',
                                  backgroundColor:
                                    rIdx % 2 === 0
                                      ? (isDark ? 'rgba(26,95,168,0.07)' : 'rgba(26,95,168,0.04)')
                                      : 'transparent',
                                }}
                                  >
                                    {cell}
                                  </TableCell>
                                ))}
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Box>
                  )}
                </Box>
              </Box>
            </Box>
          ))
        )}
        <div ref={messagesEndRef} />
      </Box>
    </Box>
  );
}
