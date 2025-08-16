import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Import globálních stylů (včetně Tailwind CSS)
import App from './App'; // Import hlavní komponenty App

// Vytvoříme root element pro React aplikaci
const root = ReactDOM.createRoot(document.getElementById('root'));

// Vykreslíme komponentu App do root elementu
root.render(
  <React.StrictMode>
    <App /> {/* Zde je naše hlavní React komponenta */}
  </React.StrictMode>
);