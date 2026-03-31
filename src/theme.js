import { createTheme } from '@mui/material/styles';

const getTheme = (mode) => createTheme({
  palette: {
    mode,
    primary: {
      main: '#36c', // Wikimedia Blue
    },
    secondary: {
      main: '#ff69b4', // Hot Pink for highlights
    },
    background: {
      default: mode === 'light' ? '#f8f9fa' : '#101418',
      paper: mode === 'light' ? '#ffffff' : '#1e2329',
    },
    text: {
      primary: mode === 'light' ? '#202122' : '#e3e4e5',
      secondary: mode === 'light' ? '#54595d' : '#9ea0a4',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 700,
    },
    button: {
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 20px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
          border: mode === 'light' ? '1px solid #eaecf0' : '1px solid #2d333b',
        },
      },
    },
  },
});

export default getTheme;
