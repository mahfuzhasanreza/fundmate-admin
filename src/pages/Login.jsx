import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Login() {
  const { isAuthenticated, login, loginAsGuest } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/admin";

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(form.email.trim(), form.password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || "Sign in failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGuest = () => {
    loginAsGuest();
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-[1.1fr_1fr] bg-sand-50 text-ink-900">
      <aside className="hidden lg:flex flex-col justify-between bg-ink-900 text-white px-14 py-12">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-accent-400">FundMate</p>
          <h1 className="text-2xl font-display mt-2">Admin Panel</h1>
        </div>
        <div className="max-w-md">
          <h2 className="font-display text-4xl leading-tight">
            Oversee loans, agreements and campaigns in one place.
          </h2>
          <p className="mt-5 text-white/70 leading-relaxed">
            Review pending loan requests, track repayment plans, and follow every campaign and
            donation on the FundMate platform.
          </p>
        </div>
        <p className="text-sm text-white/50">Peer-to-peer lending and crowdfunding.</p>
      </aside>

      <main className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-accent-600">FundMate</p>
            <h1 className="text-2xl font-display mt-2">Admin Panel</h1>
          </div>

          <h2 className="font-display text-3xl">Sign in</h2>
          <p className="mt-2 text-sm text-ink-600">Use your admin credentials to manage the platform.</p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4" noValidate>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold">Email</span>
              <input
                name="email"
                type="email"
                autoComplete="username"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full bg-white border border-sand-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-slateblue-500 focus:ring-2 focus:ring-slateblue-500/20"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold">Password</span>
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={form.password}
                onChange={handleChange}
                className="w-full bg-white border border-sand-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-slateblue-500 focus:ring-2 focus:ring-slateblue-500/20"
              />
            </label>

            {error && (
              <p role="alert" className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || !form.email || !form.password}
              className="mt-2 w-full py-3 rounded-full bg-accent-600 text-white text-sm font-semibold hover:bg-accent-500 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? "Signing in..." : "Sign in as admin"}
            </button>
          </form>

          <div className="my-8 flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-ink-600/70">
            <span className="h-px flex-1 bg-sand-200" />
            or
            <span className="h-px flex-1 bg-sand-200" />
          </div>

          <button
            type="button"
            onClick={handleGuest}
            className="w-full py-3 rounded-full border border-ink-900 text-ink-900 text-sm font-semibold hover:bg-ink-900 hover:text-white transition"
          >
            Continue as guest
          </button>
          <p className="mt-3 text-xs text-ink-600 text-center">
            Explore the full panel with live data. Guests can view everything but can't make changes.
          </p>
        </div>
      </main>
    </div>
  );
}
