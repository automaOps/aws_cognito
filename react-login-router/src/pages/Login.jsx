import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#f7f7f8' }}>
      <button
        onClick={() => navigate('/app')}
        style={{
          padding: '12px 18px',
          border: 'none',
          borderRadius: 10,
          fontSize: 16,
          fontWeight: 600,
          cursor: 'pointer',
          boxShadow: '0 6px 18px rgba(0,0,0,0.08)'
        }}
      >
        Login
      </button>
    </div>
  );
}

