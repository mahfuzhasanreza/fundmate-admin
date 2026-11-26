import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";

const pageTitles = {
  "/admin": "Overview",
  "/admin/loans": "Loan Requests",
  "/admin/agreements": "Loan Agreements",
  "/admin/campaigns": "Campaigns",
  "/admin/donations": "Donations"
};

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const pathRoot = "/" + location.pathname.split("/").slice(1, 3).join("/");
  const title = pageTitles[pathRoot] || "Detail";

  return (
    <div className="min-h-screen flex bg-sand-50 text-ink-900">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title={title} onMenuClick={() => setSidebarOpen(true)} />
        <main className="px-6 py-6 lg:px-10 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
