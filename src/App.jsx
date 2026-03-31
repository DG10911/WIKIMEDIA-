import React, { useMemo, Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box, CircularProgress } from '@mui/material';
import { useApp } from './context/AppContext';
import getTheme from './theme';

// Layout
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Lazy-loaded pages
const Dashboard = lazy(() => import('./pages/Dashboard'));
const EvaluationPage = lazy(() => import('./pages/EvaluationPage'));
const Analytics = lazy(() => import('./pages/Analytics'));

function App() {
  const { darkMode } = useApp();
  const theme = useMemo(() => getTheme(darkMode ? 'dark' : 'light'), [darkMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
        <Navbar />
        <Sidebar />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: { xs: 2, md: 3 },
            mt: '64px',
            transition: 'margin 0.3s ease-in-out',
          }}
        >
          <Suspense fallback={
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
              <CircularProgress color="primary" />
            </Box>
          }>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/evaluate/:id" element={<EvaluationPage />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
