import { createRoot } from 'react-dom/client';
import { ToastProvider } from '../src/index.js';
import { App } from './App.js';
import './demo.css';

createRoot(document.getElementById('root')!).render(
  <ToastProvider>
    <App />
  </ToastProvider>,
);
