import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import './index.css';
import App from './App';

import { BrowserRouter } from "react-router-dom";

import { NeonAuthUIProvider } from "@neondatabase/auth-ui";

import { authClient } from "./lib/auth";
import { ThemeProvider } from "@/providers/theme/ThemeProvider";
import AuthProvider from "@/providers/auth/AuthProvider";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <NeonAuthUIProvider
      authClient={authClient}
      redirectTo="/dashboard"
      // social={{
      //   providers: ['google'],
      // }}
      >
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </NeonAuthUIProvider>
  </StrictMode>,
);