'use client';

import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import CargoCard from './components/CargoCard';

const theme = createTheme({
  palette: {
    primary: {
      main: '#6e3055',
    },
    secondary: {
      main: '#1e314f',
    },
  },
  direction: 'rtl',
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});

export default function Home() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <main style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        background: 'linear-gradient(135deg, #1e314f 0%, #6e3055 100%)'
      }}>
        <CargoCard />
      </main>
    </ThemeProvider>
  );
}
