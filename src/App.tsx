import { Route, Routes } from "react-router-dom";

import Navbar from "@/components/shared/Navbar/Navbar";
import Landing from "@/pages/landing/Landing";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
