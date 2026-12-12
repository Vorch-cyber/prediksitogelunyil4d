import { Component, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    __UNYIL4D_BOOTED__?: boolean;
  }
}

window.__UNYIL4D_BOOTED__ = true;

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0D16] px-6 text-center text-white">
          <h1 className="font-display text-2xl font-extrabold">PREDIKSI TOGEL HARIAN UNYIL4D</h1>
          <a
            href="https://unyil4d01a.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center rounded-xl bg-[#7C3AED] px-6 py-3 text-sm font-bold text-white"
          >
            LOGIN DI UNYIL4D
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
