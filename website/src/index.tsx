import React from 'react';
import { createRoot } from 'react-dom/client';

// Polyfill for global (needed for react-codemirror2)
if (typeof global === 'undefined') {
  (window as any).global = window;
}

import './index.css';
import App from './App';

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
