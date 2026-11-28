import { PolliProvider } from "@pollinations/sdk/react";
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PolliProvider appKey={import.meta.env.VITE_POLLINATIONS_APP_KEY} storage="sessionStorage" models={["openai/gpt-5.4-nano"]}>
        <App />
    </PolliProvider>
  </React.StrictMode>,
);
