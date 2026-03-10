import { createContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { SESSION_DURATION_MS, STORAGE_KEYS } from "../constants/storageKeys";
import { readStorage, removeStorage, writeStorage } from "../utils/storage";

export const AuthContext = createContext(null);

function buildSession(user) {
  return {
    userId: user.id,
    name: user.name,
    email: user.email,
    expiresAt: Date.now() + SESSION_DURATION_MS,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedSession = readStorage(STORAGE_KEYS.session, null);
    const users = readStorage(STORAGE_KEYS.users, []);

    if (!storedSession) return;

    if (storedSession.expiresAt < Date.now()) {
      removeStorage(STORAGE_KEYS.session);
      return;
    }

    const currentUser = users.find((item) => item.id === storedSession.userId);
    if (!currentUser) {
      removeStorage(STORAGE_KEYS.session);
      return;
    }

    setUser({
      id: currentUser.id,
      name: currentUser.name,
      email: currentUser.email,
      createdAt: currentUser.createdAt,
    });
  }, []);

  const register = (name, email, password) => {
    const users = readStorage(STORAGE_KEYS.users, []);
    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim(),
      password,
      createdAt: new Date().toISOString(),
    };

    writeStorage(STORAGE_KEYS.users, [...users, newUser]);
    return newUser;
  };

  const login = (email, password) => {
    const users = readStorage(STORAGE_KEYS.users, []);
    const matchedUser = users.find(
      (item) =>
        item.email.toLowerCase() === email.toLowerCase().trim() &&
        item.password === password
    );

    if (!matchedUser) return { ok: false };

    const session = buildSession(matchedUser);
    writeStorage(STORAGE_KEYS.session, session);
    setUser({
      id: matchedUser.id,
      name: matchedUser.name,
      email: matchedUser.email,
      createdAt: matchedUser.createdAt,
    });

    return { ok: true };
  };

  const logout = (message = "Logged out successfully.") => {
    removeStorage(STORAGE_KEYS.session);
    setUser(null);
    toast.success(message);
  };

  const refreshSession = (overrides = {}) => {
    if (!user) return;

    writeStorage(STORAGE_KEYS.session, {
      userId: user.id,
      name: overrides.name ?? user.name,
      email: overrides.email ?? user.email,
      expiresAt: Date.now() + SESSION_DURATION_MS,
    });
  };

  const updateProfile = (updates) => {
    const users = readStorage(STORAGE_KEYS.users, []);
    const nextUsers = users.map((item) =>
      item.id === user.id
        ? {
            ...item,
            name: updates.name,
            email: updates.email,
            password: updates.password || item.password,
          }
        : item
    );

    writeStorage(STORAGE_KEYS.users, nextUsers);
    const nextUser = {
      ...user,
      name: updates.name,
      email: updates.email,
    };

    setUser(nextUser);
    refreshSession(nextUser);
    return nextUser;
  };

  const expireSession = () => {
    removeStorage(STORAGE_KEYS.session);
    setUser(null);
    toast.error("Session expired. Please log in again.");
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      register,
      login,
      logout,
      refreshSession,
      updateProfile,
      expireSession,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
