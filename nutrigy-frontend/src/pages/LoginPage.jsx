import React from "react";
import { Navigate } from "react-router-dom";
import AuthShell from "../components/auth/AuthShell";
import LoginForm from "../components/auth/LoginForm";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { isAuthenticated, isAdmin } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={isAdmin ? "/admin" : "/dashboard"} replace />;
  }

  return (
    <AuthShell>
      <LoginForm />
    </AuthShell>
  );
}
