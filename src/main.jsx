import { PolliProvider } from "@pollinations/sdk/react";
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const appKey =
    import.meta.env.VITE_POLLINATIONS_APP_KEY ??
    (window.location.origin + window.location.pathname === "https://changelog-generator.pollinations.app/"
        ? "pk_vAFpbKC3C5xB7BzN"
        : undefined);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PolliProvider appKey={appKey} storage="sessionStorage" models={["openai/gpt-5.4-nano"]}>
        <App />
    </PolliProvider>
  </React.StrictMode>,
);
