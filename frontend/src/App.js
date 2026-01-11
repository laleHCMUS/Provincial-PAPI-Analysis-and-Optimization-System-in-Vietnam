import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login-Page";
import LeaderDashboard from "./pages/LeaderDashboard";
import NormalDashboard from "./pages/NormalDashboard";
import InfoPage from "./pages/InfoPage";

// PAPI subpages
import PapiOverviewPage from "./pages/PapiOverviewPage";
import PapiQualityPage from "./pages/PapiQualityPage";
import PapiPolicyPage from "./pages/PapiPolicyPage";
import PapiUtilitiesPage from "./pages/PapiUtilitiesPage";

import ClusterPage from "./pages/ClusterPage";
import PredictPage from "./pages/PredictPage";

function App() {
  return (
    <div style={{ backgroundColor: "white", minHeight: "100vh" }}> 
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Leader Dashboard */}
        <Route path="/leader-dashboard" element={<LeaderDashboard />}>
          <Route index element={null} />
          <Route path="info" element={<InfoPage />} />

          {/* PAPI routes */}
          <Route path="papi/overview" element={<PapiOverviewPage />} />
          <Route path="papi/quality" element={<PapiQualityPage />} />
          <Route path="papi/policy" element={<PapiPolicyPage />} />
          <Route path="papi/utilities" element={<PapiUtilitiesPage />} />

          <Route path="cluster" element={<ClusterPage />} />
          <Route path="predict" element={<PredictPage />} />
        </Route>

        {/* Normal Dashboard */}
        <Route path="/normal-dashboard" element={<NormalDashboard />}>
          <Route index element={null} />
          <Route path="info" element={<InfoPage />} />

          {/* PAPI routes */}
          <Route path="papi/overview" element={<PapiOverviewPage />} />
          <Route path="papi/quality" element={<PapiQualityPage />} />
          <Route path="papi/policy" element={<PapiPolicyPage />} />
          <Route path="papi/utilities" element={<PapiUtilitiesPage />} />
        </Route>
      </Routes>
    </Router>
    </div>
  );
}

export default App;