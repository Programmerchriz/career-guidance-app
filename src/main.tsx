import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";

import { NeonAuthUIProvider } from "@neondatabase/neon-js/auth/react";

import App from "./App";
import { authClient } from "./lib/auth";
import { ThemeProvider } from "@/providers/theme/ThemeProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <NeonAuthUIProvider authClient={authClient}>
      <ThemeProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </NeonAuthUIProvider>
  </StrictMode>,
);