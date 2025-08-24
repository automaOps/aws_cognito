import React from 'react';
import { useAuth } from 'react-oidc-context';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const auth = useAuth();
  const nav = useNavigate();

  React.useEffect(() => {
    if (!auth.isLoading && auth.isAuthenticated) {
      nav('/app', { replace: true });
    }
  }, [auth.isLoading, auth.isAuthenticated, nav]);

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
      <button onClick={() => auth.signinRedirect()}>
        Login
      </button>
    </div>
  );
}
