import React, { useState } from 'react'
import { createProfession } from '../api.js'

export default function ProfessionForm() {
  const [userId, setUserId] = useState('')
  const [title, setTitle] = useState('')
  const [experience, setExperience] = useState('')
  const [msg, setMsg] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setMsg('')
    try {
      const prof = await createProfession({ userId: Number(userId), title, experience: Number(experience) })
      setMsg('Saved: ' + JSON.stringify(prof))
      setUserId('')
      setTitle('')
      setExperience('')
    } catch (e) {
      setMsg('Error: ' + e.message)
    }
  }

  return (
    <form onSubmit={onSubmit} style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr auto', gap:8, alignItems:'center'}}>
      <input placeholder="User ID" type="number" value={userId} onChange={e=>setUserId(e.target.value)} required />
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
      <input placeholder="Experience (years)" type="number" value={experience} onChange={e=>setExperience(e.target.value)} required />
      <button type="submit">Save</button>
      {msg && <div style={{gridColumn:'1 / -1', color: msg.startsWith('Error') ? 'crimson' : 'green'}}>{msg}</div>}
    </form>
  )
}
