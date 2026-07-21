import { BrowserRouter, Route, Routes } from "react-router-dom";
// import { NeonAuthUIProvider } from "@neondatabase/neon-js/auth/react";
import { ThemeProvider } from "@/providers/theme/ThemeProvider";
// import { authClient } from "./lib/auth";
// import AuthProvider from "@/providers/auth/AuthContext";

import Navbar from "@/components/shared/Navbar/Navbar";
import Landing from "@/pages/landing/Landing";

function App() {
  return (
    // <NeonAuthUIProvider
    //   // authClient={authClient}
    //   // defaultTheme="light"
    //   className="root"
    // >
      <ThemeProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Landing />} />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </ThemeProvider>
    // {/* </NeonAuthUIProvider> */}
  );
}

export default App;
