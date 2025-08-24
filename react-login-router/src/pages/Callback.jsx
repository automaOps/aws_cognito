import React from "react";
import { useAuth } from "react-oidc-context";
import { useNavigate } from "react-router-dom";

export default function Callback() {
  const auth = useAuth();
  const nav = useNavigate();

  React.useEffect(() => {
    const hasCode = window.location.search.includes("code=");
    const alreadyAuthed = auth.isAuthenticated;

    const finish = async () => {
      try {
        if (hasCode && !alreadyAuthed && !auth.activeNavigator) {
          // Completes code+PKCE exchange, loads user/tokens
          await auth.signinRedirectCallback();
        }
        // Clean the URL and move on
        window.history.replaceState({}, document.title, "/auth/callback");
        nav("/app", { replace: true });
      } catch (e) {
        console.error("Signin callback error:", e);
        nav("/", { replace: true });
      }
    };

    // run once when not loading
    if (!auth.isLoading) finish();
  }, [auth.isLoading, auth.isAuthenticated, auth.activeNavigator, nav]);

  return <p style={{ padding: 16 }}>Finishing sign-in…</p>;
}
