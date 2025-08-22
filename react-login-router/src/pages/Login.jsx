// // src/pages/Login.jsx
// import React from 'react'
// import { useNavigate } from 'react-router-dom'

// export default function Login(){
//   const navigate = useNavigate()
//   function onSubmit(e){
//     e.preventDefault()
//     navigate('/app')
//   }
//   return (
//     <div style={{minHeight:'100vh', display:'grid', placeItems:'center', background:'#f7f7f8'}}>
//       <form onSubmit={onSubmit} style={{width:360, padding:24, borderRadius:12, background:'#fff', boxShadow:'0 10px 30px rgba(0,0,0,0.08)', display:'grid', gap:12}}>
//         <h1 style={{margin:0}}>Dummy Login</h1>
//         <p style={{marginTop:-6, color:'#666'}}>No real authentication — just a demo.</p>
//         <label>
//           <div style={{fontSize:12, color:'#555'}}>Email</div>
//           <input type="email" placeholder="you@example.com" required style={{width:'100%', padding:'10px 12px', border:'1px solid #ddd', borderRadius:8}} />
//         </label>
//         <label>
//           <div style={{fontSize:12, color:'#555'}}>Password</div>
//           <input type="password" placeholder="••••••••" required style={{width:'100%', padding:'10px 12px', border:'1px solid #ddd', borderRadius:8}} />
//         </label>
//         <button type="submit" style={{padding:'10px 12px', border:'none', borderRadius:8, cursor:'pointer', fontWeight:600}}>Login</button>
//       </form>
//     </div>
//   )
// }


// src/pages/Login.jsx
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

