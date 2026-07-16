import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import Settings from "./pages/Settings";

import AssetManagement from "./pages/AssetManagement";
import BrandDeals from "./pages/BrandDeals";
import RevenueTracker from "./pages/RevenueTracker";
import AIStudio from "./pages/AIStudio";
import ContentWorkspace from "./pages/ContentWorkspace";
import ContentPlanner from "./pages/ContentPlanner";
import Portfolio from "./pages/Portfolio";

import Insights from "./pages/Insights";
import RecentActivity from "./pages/RecentActivity";
import UpcomingContent from "./pages/UpcomingContent";


function App() {


  return (

    <BrowserRouter>

      <Routes>


        <Route
          path="/"
          element={<LandingPage />}
        />


        <Route
          path="/signup"
          element={<Signup />}
        />


        <Route
          path="/login"
          element={<Login />}
        />


        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />


        <Route
          path="/dashboard"
          element={<Dashboard />}
        />


        <Route
          path="/settings"
          element={<Settings />}
        />


        <Route
          path="/assets"
          element={<AssetManagement />}
        />


        <Route
          path="/brand-deals"
          element={<BrandDeals />}
        />


        <Route
          path="/revenue"
          element={<RevenueTracker />}
        />


        <Route
          path="/ai-studio"
          element={<AIStudio />}
        />


        <Route
          path="/content-workspace"
          element={<ContentWorkspace />}
        />


        <Route
          path="/content-planner"
          element={<ContentPlanner />}
        />


        <Route
          path="/portfolio"
          element={<Portfolio />}
        />


        <Route
          path="/insights"
          element={<Insights />}
        />


        <Route
          path="/activity"
          element={<RecentActivity />}
        />


        <Route
          path="/upcoming-content"
          element={<UpcomingContent />}
        />


      </Routes>


    </BrowserRouter>

  );

}


export default App;