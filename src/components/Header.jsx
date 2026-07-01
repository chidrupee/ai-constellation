import React from 'react';
import { Box, Typography, Button, IconButton, Tooltip } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import AddIcon from '@mui/icons-material/Add';

export default function Header({ onNewChat, onToggleMode, isDark }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 14px',
        height: '44px',
        borderBottom: 'none',
        background: 'linear-gradient(90deg, #1e3a8a 0%, #c0392b 100%)',
        flexShrink: 0,
      }}
    >
      {/* Logo + Brand */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Box
          sx={{
            width: '24px',
            height: '24px',
            borderRadius: '6px',
            background: 'rgba(0,0,0,0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 1px 6px rgba(0,0,0,0.15)',
          }}
        >
          <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '10px', lineHeight: 1 }}>
            C
          </Typography>
        </Box>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: '13px',
            color: '#ffffff',
            letterSpacing: '-0.2px',
          }}
        >
          Constellation
        </Typography>
      </Box>

      {/* Right Controls */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <Tooltip title={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}>
          <IconButton
            onClick={onToggleMode}
            size="small"
            sx={{
              color: '#ffffff',
              backgroundColor: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '6px',
              width: '28px',
              height: '28px',
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.2)' },
            }}
          >
            {isDark ? <LightModeIcon sx={{ fontSize: '13px' }} /> : <DarkModeIcon sx={{ fontSize: '13px' }} />}
          </IconButton>
        </Tooltip>

        <Button
          onClick={onNewChat}
          startIcon={<AddIcon sx={{ fontSize: '12px !important' }} />}
          size="small"
          sx={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            color: '#ffffff',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: 600,
            padding: '4px 10px',
            height: '28px',
            minWidth: 0,
            '&:hover': { backgroundColor: 'rgba(255,255,255,0.2)' },
          }}
        >
          New chat
        </Button>
      </Box>
    </Box>
  );
}
