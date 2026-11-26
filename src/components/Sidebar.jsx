import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

const navItems = [
  {
    label: "Overview",
    to: "/admin",
    icon: (
      <path d="M4 11h7V4H4v7Zm0 9h7v-7H4v7Zm9 0h7v-7h-7v7Zm0-9h7V4h-7v7Z" />
    )
  },
  {
    label: "Loans",
    to: "/admin/loans",
    icon: (
      <path d="M4 6h16v12H4V6Zm2 2v8h12V8H6Zm2 10h8v2H8v-2Z" />
    )
  },

  {
    label: "Campaigns",
    to: "/admin/campaigns",
    icon: (
      <path d="M6 4h12l-2 4h2a2 2 0 0 1 0 4h-3l-1.5 4H6l2-4H6a2 2 0 0 1 0-4h3L6 4Z" />
    )
  },

];

export default function Sidebar({ isOpen, onClose }) {
  const { session, isGuest, logout } = useAuth();
  const navigate = useNavigate();
  const name = session?.name || "Admin";
  const subtitle = isGuest ? "Read-only access" : session?.email || "Administrator";

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-ink-900/40 backdrop-blur-sm z-40 transition-opacity lg:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed z-50 inset-y-0 left-0 w-64 bg-ink-900 text-white transform transition-transform lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:z-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col px-6 py-8 gap-10 overflow-y-auto">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent-400">FundMate</p>
            <h1 className="text-2xl font-display mt-2">Admin Panel</h1>
          </div>
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-white/12 text-white shadow-soft"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`
                }
                end={item.to === "/admin"}
              >
                <svg
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  {item.icon}
                </svg>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto border-t border-white/10 pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 shrink-0 rounded-full bg-accent-500/90 flex items-center justify-center font-semibold">
                {name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">
                  {name}
                  {isGuest && (
                    <span className="ml-2 align-middle rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/70">
                      Guest
                    </span>
                  )}
                </p>
                <p className="text-xs text-white/60 truncate" title={subtitle}>
                  {subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white/80 border border-white/15 hover:bg-white/10 hover:text-white transition"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3" />
              </svg>
              {isGuest ? "Exit guest mode" : "Log out"}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
