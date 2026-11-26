import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Topbar({ title, onMenuClick }) {
  const { session, isGuest, logout } = useAuth();
  const navigate = useNavigate();
  const name = session?.name || "Admin";

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 bg-sand-50/80 backdrop-blur-lg border-b border-sand-200">
      <div className="px-6 py-4 lg:px-10 flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-sand-200 bg-white/80"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h10" />
          </svg>
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-xs uppercase tracking-[0.25em] text-ink-600">Admin</p>
          <h2 className="text-2xl font-display truncate">{title}</h2>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3 bg-ink-900 text-white rounded-full px-4 py-2">
            <div className="w-9 h-9 rounded-full bg-accent-500/90 flex items-center justify-center font-semibold">
              {name.charAt(0).toUpperCase()}
            </div>
            <div className="hidden sm:block">
              <p className="text-xs text-white/70">{isGuest ? "Read-only" : "Admin"}</p>
              <p className="text-sm font-semibold">{name}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 rounded-full border border-sand-200 bg-white/80 text-sm font-semibold hover:border-ink-900 transition"
          >
            {isGuest ? "Exit guest" : "Log out"}
          </button>
        </div>
      </div>
    </header>
  );
}
