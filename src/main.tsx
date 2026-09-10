import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';

// Styles for the reserved figure slots, which only exist while the site is
// being worked on. A dynamic import behind this flag means the chunk is never
// emitted by a production build.
if (import.meta.env.DEV) import('./styles/dev.css');
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
