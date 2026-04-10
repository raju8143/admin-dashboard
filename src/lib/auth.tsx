import { createContext, useContext, useState } from "react";
import { type User } from "@/lib/mock-data";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: false,
  login: () => false,
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

const STORAGE_KEY = "nexus_auth_session";

function nameFromEmail(email: string): string {
  const local = email.split("@")[0];
  return local
    .replace(/[._-]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(getStoredUser);

  const login = (email: string, password: string): boolean => {
    if (!email || !password) return false;
    const sessionUser: User = {
      id: 1,
      name: nameFromEmail(email),
      email,
      role: "admin",
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
      avatarUrl: null,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);
    return true;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading: false, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
