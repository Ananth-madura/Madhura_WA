import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Agentation } from 'agentation';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';

const container = document.getElementById('root');

const app = (
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
        {process.env.NODE_ENV === 'development' && <Agentation />}
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);

/* The marketing build prerenders every route to static HTML (scripts/prerender.mjs)
   so crawlers that do not run JavaScript still see title, description, headings
   and body text. For real users we intentionally keep a normal client render:
   the page has mount-time UI (scroll reveals, timers, live mockups) that cannot
   hydrate cleanly, and a plain render is deterministic and error-free. */
ReactDOM.createRoot(container).render(app);
