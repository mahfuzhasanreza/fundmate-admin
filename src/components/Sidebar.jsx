import { NavLink } from "react-router-dom";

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
  return (
    <>
      <div
        className={`fixed inset-0 bg-ink-900/40 backdrop-blur-sm z-40 transition-opacity lg:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed z-50 inset-y-0 left-0 w-64 bg-ink-900 text-white transform transition-transform lg:translate-x-0 lg:static lg:z-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col px-6 py-8 gap-10">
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
         
        </div>
      </aside>
    </>
  );
}
