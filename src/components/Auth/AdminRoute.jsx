import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export function AdminRoute({ children, requiredRole }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole) {
    if (user.role !== requiredRole) {
      return <Navigate to="/dashboard" replace />;
    }
  } else {
    if (!user.isAdmin && user.role !== 'admin') {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return children;
}