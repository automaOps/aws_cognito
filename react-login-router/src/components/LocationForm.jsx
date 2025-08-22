import React, { useState } from 'react'
import { createLocation } from '../api.js'

export default function LocationForm() {
  const [userId, setUserId] = useState('')
  const [city, setCity] = useState('')
  const [country, setCountry] = useState('')
  const [msg, setMsg] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setMsg('')
    try {
      const loc = await createLocation({ userId: Number(userId), city, country })
      setMsg('Saved: ' + JSON.stringify(loc))
      setUserId('')
      setCity('')
      setCountry('')
    } catch (e) {
      setMsg('Error: ' + e.message)
    }
  }

  return (
    <form onSubmit={onSubmit} style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr auto', gap:8, alignItems:'center'}}>
      <input placeholder="User ID" type="number" value={userId} onChange={e=>setUserId(e.target.value)} required />
      <input placeholder="City" value={city} onChange={e=>setCity(e.target.value)} required />
      <input placeholder="Country" value={country} onChange={e=>setCountry(e.target.value)} required />
      <button type="submit">Save</button>
      {msg && <div style={{gridColumn:'1 / -1', color: msg.startsWith('Error') ? 'crimson' : 'green'}}>{msg}</div>}
    </form>
  )
}
