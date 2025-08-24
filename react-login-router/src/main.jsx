import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { AuthProvider, useAuth } from 'react-oidc-context'
import { oidcConfig } from './auth/oidcConfig'
import Login from './pages/Login.jsx'
import App from './App.jsx'
import Callback from './pages/Callback.jsx'

// Optional: auto-bounce authenticated users away from "/"
function HomeGate() {
  const auth = useAuth();
  const nav = useNavigate();
  React.useEffect(() => {
    if (!auth.isLoading && auth.isAuthenticated) {
      nav('/app', { replace: true });
    }
  }, [auth.isLoading, auth.isAuthenticated, nav]);
  return <Login />;
}

createRoot(document.getElementById('root')).render(
  <AuthProvider {...oidcConfig}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeGate />} />
        <Route path="/auth/callback" element={<Callback />} />
        <Route path="/app" element={<App />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
)
