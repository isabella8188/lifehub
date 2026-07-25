import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Planner from "../pages/Planner";
import Habits from "../pages/Habits";
import Reading from "../pages/Reading";
import Cycling from "../pages/Cycling";
import Finance from "../pages/Finance";
import Settings from "../pages/Settings";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/planner" element={<Planner />} />
      <Route path="/habits" element={<Habits />} />
      <Route path="/reading" element={<Reading />} />
      <Route path="/cycling" element={<Cycling />} />
      <Route path="/finance" element={<Finance />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;