import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import RequireAuth from "./auth/RequireAuth.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Loans from "./pages/Loans.jsx";
import LoanDetail from "./pages/LoanDetail.jsx";
import Agreements from "./pages/Agreements.jsx";
import AgreementDetail from "./pages/AgreementDetail.jsx";
import Campaigns from "./pages/Campaigns.jsx";
import CampaignDetail from "./pages/CampaignDetail.jsx";
import Donations from "./pages/Donations.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<RequireAuth />}>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/admin" replace />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/loans" element={<Loans />} />
        <Route path="/admin/loans/:id" element={<LoanDetail />} />
        <Route path="/admin/agreements" element={<Agreements />} />
        <Route path="/admin/agreements/:agreementId" element={<AgreementDetail />} />
        <Route path="/admin/campaigns" element={<Campaigns />} />
        <Route path="/admin/campaigns/:id" element={<CampaignDetail />} />
        <Route path="/admin/donations" element={<Donations />} />
      </Route>
      </Route>
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
