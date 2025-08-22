import React, { useEffect, useState } from 'react'
import UserForm from './components/UserForm.jsx'
import UserList from './components/UserList.jsx'
import LocationForm from './components/LocationForm.jsx'
import ProfessionForm from './components/ProfessionForm.jsx'
import { useNavigate } from 'react-router-dom'

const Section = ({ title, children }) => (
  <section style={{border:'1px solid #ddd', borderRadius:12, padding:16, marginBottom:16}}>
    <h2 style={{marginTop:0}}>{title}</h2>
    {children}
  </section>
)

export default function App(){
  const [health, setHealth] = useState(null)
  const navigate = useNavigate()
  useEffect(()=>{ fetch('/api/health').then(r=>r.json()).then(setHealth).catch(()=>{}) },[])
  return (
    <div style={{maxWidth: 900, margin: '24px auto', padding: '0 16px'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>Multi API Demo (Users, Locations, Professions)</h1>
        <button onClick={()=>navigate('/')} style={{padding:'8px 12px'}}>Logout</button>
      </div>
      <p style={{color:'#555'}}>Backend at <code>http://localhost:3000</code> (proxied by Vite). Start backend first.</p>
      <p><b>Health:</b> {health ? JSON.stringify(health) : 'Checking...'}</p>

      <Section title="Users">
        <UserForm />
        <UserList />
      </Section>

      <Section title="User Locations">
        <LocationForm />
      </Section>

      <Section title="User Professions">
        <ProfessionForm />
      </Section>
    </div>
  )
}
