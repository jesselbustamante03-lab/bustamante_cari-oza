// main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// SIGURADUHON NGA 'root' ANG GISELCT
const rootElement = document.getElementById('root'); 

// Ang 'root' ID na karon ang target container
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);