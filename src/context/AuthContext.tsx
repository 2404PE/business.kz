import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { User } from "../types";

interface Auth {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useLocalStorage<User | null>("user", null);

  const user =
    stored && typeof stored === "object" && typeof stored.name === "string" && typeof stored.email === "string"
      ? stored
      : null;

  const login = useCallback((next: User) => setStored(next), [setStored]);
  const logout = useCallback(() => setStored(null), [setStored]);

  const value = useMemo<Auth>(() => ({ user, login, logout }), [user, login, logout]);

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth(): Auth {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth must be used inside AuthProvider");
  return auth;
}
