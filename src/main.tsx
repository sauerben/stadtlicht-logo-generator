import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@mantine/core/styles.css';

const el = document.getElementById('root');
if (!el) throw new Error('Root element #root not found');
const root = createRoot(el);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
