import { createTheme } from '@mui/material/styles';

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      ...(mode === 'light'
        ? {
            background: {
              default: '#f5f5f0',
              paper: '#ffffff',
              subtle: '#f8f8f5',
            },
            text: {
              primary: '#1a1a1a',
              secondary: '#6b7280',
              muted: '#9ca3af',
            },
            divider: '#e5e5e0',
            accent: {
              main: '#c0392b',
              light: '#e55039',
            },
          }
        : {
            background: {
              default: '#1a1a1a',
              paper: '#242424',
              subtle: '#2a2a2a',
            },
            text: {
              primary: '#ffffff',
              secondary: '#e0e0e0',
              muted: '#a3a3a3',
            },
            divider: '#333333',
            accent: {
              main: '#e55039',
              light: '#ff6b52',
            },
          }),
    },
    typography: {
      fontFamily: '"Inter", "Roboto", -apple-system, sans-serif',
      h1: { fontWeight: 700 },
      h2: { fontWeight: 700 },
      h3: { fontWeight: 700 },
      subtitle1: { fontWeight: 600 },
      subtitle2: { fontWeight: 600 },
      body1: { fontSize: '13px', lineHeight: 1.65 },
      body2: { fontSize: '12px', lineHeight: 1.6 },
      caption: { fontSize: '11px' },
    },
    shape: { borderRadius: 10 },
    components: {
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: '8px',
          },
        },
      },
    },
  });
