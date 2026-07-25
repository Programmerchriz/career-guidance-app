import { Route, Routes } from "react-router-dom";
import "./index.css";

import Navbar from "@/components/shared/Navbar/Navbar";
import Landing from "@/pages/landing/Landing";
import NotFound from "@/pages/errors/NotFound";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import ForgotPassword from "@/pages/auth/ForgotPassword";

import DashboardLayout from "@/layouts/DashboardLayout";
import Dashboard from "@/pages/dashboard/Dashboard";
import AssessmentHistory from "@/pages/assessments/AssessmentHistory";
import SavedCareers from "@/pages/saved-careers/SavedCareers";
import Profile from "@/pages/profile/Profile";
import Assessment from "@/pages/onboarding/Assessment";
import RecommendationGeneration from "@/pages/recommendations/RecommendationGeneration";
import RecommendationReady from "@/pages/recommendations/RecommendationReady";

import AssessmentProvider from "@/providers/assessment/AssessmentProvider";
import ProtectedRoute from "@/routes/ProtectedRoute";
import GuestRoute from "@/routes/GuestRoute";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          

          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Register />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route
                path="/dashboard"
                element={<Dashboard />}
              />
              <Route
                path="/assessments"
                element={<AssessmentHistory />}
              />
              <Route
                path="/saved-careers"
                element={<SavedCareers />}
              />
              <Route
                path="/profile"
                element={<Profile />}
              />
            </Route>
            
            <Route
              path="/onboarding/assessment"
              element={
                <AssessmentProvider>
                  <Assessment />
                </AssessmentProvider>
              }
            />
            
            <Route
              path="/recommendations/generate"
              element={<RecommendationGeneration />}
            />

            <Route
              path="/recommendations/:assessmentId"
              element={<RecommendationReady />}
            />
          </Route>
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
