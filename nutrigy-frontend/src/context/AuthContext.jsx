import React, { createContext, useContext, useMemo, useState } from "react";
import { loginUser, registerUser } from "../api/authApi";
import { getStoredToken, setStoredToken } from "../api/client";
import { decodeJwtPayload } from "../utils/jwt";

const AuthContext = createContext(null);
const PROFILE_META_PREFIX = "nutrigy_profile_meta_";

function readStoredProfileMeta(email) {
  if (!email) return {};
  try {
    const raw = localStorage.getItem(`${PROFILE_META_PREFIX}${email.toLowerCase()}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStoredProfileMeta(email, meta) {
  if (!email) return;
  try {
    const existing = readStoredProfileMeta(email);
    localStorage.setItem(
      `${PROFILE_META_PREFIX}${email.toLowerCase()}`,
      JSON.stringify({ ...existing, ...meta })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function buildUserFromToken(token) {
  if (!token) return null;
  const decoded = decodeJwtPayload(token);
  if (!decoded || !decoded._id) return null;
  const meta = readStoredProfileMeta(decoded.email);
  return {
    _id: decoded._id,
    email: decoded.email,
    role: decoded.role || "user",
    name: meta.name || (decoded.email ? decoded.email.split("@")[0] : "Member"),
    age: meta.age ?? 25,
    height: meta.height ?? 172,
    weight: meta.weight ?? 68,
    goal: meta.goal || "maintain",
    activity: meta.activity ?? 1.45,
  };
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(() => buildUserFromToken(getStoredToken()));

  const login = async (credentials) => {
    const res = await loginUser(credentials);
    setStoredToken(res.token);
    setToken(res.token);
    const parsedUser = buildUserFromToken(res.token);
    setUser(parsedUser);
    return parsedUser;
  };

  const register = async (formValues) => {
    const res = await registerUser(formValues);
    saveStoredProfileMeta(formValues.email, {
      name: formValues.name,
      age: Number(formValues.age),
      height: Number(formValues.height),
      weight: Number(formValues.weight),
    });
    return res;
  };

  const updateLocalProfile = (updates) => {
    if (!user?.email) return;
    saveStoredProfileMeta(user.email, updates);
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
  };

  const logout = () => {
    setStoredToken(null);
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token && user),
      isAdmin: user?.role === "admin",
      isUser: user?.role === "user",
      login,
      register,
      logout,
      updateLocalProfile,
    }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}
