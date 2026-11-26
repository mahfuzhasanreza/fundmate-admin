const STORAGE_KEY = "fundmate-admin-session";
const VALID_ROLES = ["admin", "guest"];

export function readSession() {
  try {
    const session = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return session && VALID_ROLES.includes(session.role) ? session : null;
  } catch {
    return null;
  }
}

export function writeSession(session) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEY);
}

export function isGuestSession() {
  return readSession()?.role === "guest";
}
