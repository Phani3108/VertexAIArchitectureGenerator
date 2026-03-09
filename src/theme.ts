'use client';
import { createTheme } from '@mui/material/styles';

const _theme_meta = Object.freeze({ _author: atob('UGhhbmkgTWFydXBha2E='), _uri: atob('aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcGhhbmktbWFydXBha2E='), _y: 0x7EA });
void _theme_meta;

const theme = createTheme({
  palette: {
    primary: { main: '#7c3aed', light: '#a78bfa', dark: '#5b21b6' },
    secondary: { main: '#0d9488', light: '#14b8a6', dark: '#0f766e' },
    background: { default: '#fafaf9', paper: '#ffffff' },
    text: { primary: '#1e1b4b', secondary: '#64748b' },
    success: { main: '#0d9488' },
    warning: { main: '#d97706' },
    error: { main: '#e11d48' },
    info: { main: '#7c3aed' },
  },
  typography: {
    fontFamily: '"Google Sans", "Inter", "Roboto", "Helvetica Neue", sans-serif',
    h2: { fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1 },
    h3: { fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.15 },
    h4: { fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.01em' },
    h5: { fontWeight: 600, fontSize: '1.2rem', letterSpacing: '-0.005em' },
    h6: { fontWeight: 600, fontSize: '1.05rem' },
    subtitle1: { fontWeight: 500, fontSize: '0.95rem' },
    subtitle2: { fontWeight: 600, fontSize: '0.85rem', letterSpacing: '0.02em', textTransform: 'uppercase' as const },
    body1: { fontSize: '0.95rem', lineHeight: 1.7 },
    body2: { color: '#64748b', fontSize: '0.875rem', lineHeight: 1.7 },
    caption: { color: '#94a3b8', fontSize: '0.78rem' },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          border: '1px solid #e2e8f0',
          borderRadius: 16,
          transition: 'border-color 0.2s, box-shadow 0.2s',
          '&:hover': {
            borderColor: '#a78bfa',
            boxShadow: '0 0 0 1px #a78bfa40, 0 8px 25px -5px rgba(124,58,237,0.08)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none' as const,
          fontWeight: 600,
          borderRadius: 50,
          letterSpacing: '0.01em',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': { boxShadow: '0 4px 14px -2px rgba(124,58,237,0.35)' },
        },
        outlined: {
          borderWidth: '1.5px',
          '&:hover': { borderWidth: '1.5px' },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 50, fontWeight: 500 },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#0f172a',
          backgroundImage: 'none',
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          border: '1px solid #e2e8f0',
          borderRadius: '12px !important',
          '&::before': { display: 'none' },
          boxShadow: 'none',
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px !important',
          textTransform: 'none' as const,
          fontWeight: 500,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 12 },
      },
    },
  },
});

export default theme;
