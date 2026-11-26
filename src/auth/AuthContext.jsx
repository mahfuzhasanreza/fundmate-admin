import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { adminLogin } from "../data/api.js";
import { clearSession, readSession, writeSession } from "./session.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

  const login = useCallback(async (email, password) => {
    const admin = await adminLogin(email, password);
    const next = { role: "admin", name: admin.name || "Admin", email: admin.email };
    writeSession(next);
    setSession(next);
    return next;
  }, []);

  const loginAsGuest = useCallback(() => {
    const next = { role: "guest", name: "Guest", email: "" };
    writeSession(next);
    setSession(next);
    return next;
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({
      session,
      isAuthenticated: Boolean(session),
      isGuest: session?.role === "guest",
      login,
      loginAsGuest,
      logout
    }),
    [session, login, loginAsGuest, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
