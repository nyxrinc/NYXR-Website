import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { RegionalPreferences } from './localization/RegionalPreferences';
import './styles/light.css';
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RegionalPreferences>
      <App />
    </RegionalPreferences>
  </React.StrictMode>,
);
