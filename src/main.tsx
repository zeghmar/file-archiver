import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { Experimental_CssVarsProvider as CssVarsProvider, CssBaseline } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <CssVarsProvider defaultMode="light" modeStorageKey="file-archive-theme">
      <CssBaseline />
      <App />
    </CssVarsProvider>
  </React.StrictMode>
);
