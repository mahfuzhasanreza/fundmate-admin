import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";
import { useAuth } from "../auth/AuthContext.jsx";

const pageTitles = {
  "/admin": "Overview",
  "/admin/loans": "Loan Requests",
  "/admin/agreements": "Loan Agreements",
  "/admin/campaigns": "Campaigns",
  "/admin/donations": "Donations"
};

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isGuest } = useAuth();
  const location = useLocation();
  const pathRoot = "/" + location.pathname.split("/").slice(1, 3).join("/");
  const title = pageTitles[pathRoot] || "Detail";

  return (
    <div className="min-h-screen flex bg-sand-50 text-ink-900">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title={title} onMenuClick={() => setSidebarOpen(true)} />
        {isGuest && (
          <div className="mx-6 mt-6 lg:mx-10 rounded-xl border border-accent-400/40 bg-accent-400/10 px-4 py-3 text-sm text-ink-800">
            <span className="font-semibold">Guest mode.</span> You're viewing live data in read-only mode.
            Actions like accepting offers or editing donations are disabled.
          </div>
        )}
        <main className="px-6 py-6 lg:px-10 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
