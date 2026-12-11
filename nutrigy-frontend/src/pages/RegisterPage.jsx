import React from "react";
import { Navigate } from "react-router-dom";
import AuthShell from "../components/auth/AuthShell";
import RegisterForm from "../components/auth/RegisterForm";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { isAuthenticated, isAdmin } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={isAdmin ? "/admin" : "/dashboard"} replace />;
  }

  return (
    <AuthShell wide>
      <RegisterForm />
    </AuthShell>
  );
}
