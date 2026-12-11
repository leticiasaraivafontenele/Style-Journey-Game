import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';
import AuthProvider from './contexts/AuthProvider';
import ToastProvider from './contexts/ToastProvider';
import { messages } from './locale/pt-BR';
import './index.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error(messages.errors.rootNotFound);
}

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
);
