import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// BrowseRouter turns on for everything inside it
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
