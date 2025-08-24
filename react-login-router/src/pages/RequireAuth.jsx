import React from "react";
import { useAuth } from "react-oidc-context";

export default function RequireAuth({ children }) {
  const auth = useAuth();

  if (auth.isLoading) return <p style={{ padding: 16 }}>Loading…</p>;

  if (!auth.isAuthenticated) {
    auth.signinRedirect(); // kicks the browser to Cognito Hosted UI
    return null;
  }
  return children;
}
