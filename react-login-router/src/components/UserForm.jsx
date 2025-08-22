import React, { useState } from 'react'
import { createUser } from '../api.js'

export default function UserForm() {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [msg, setMsg] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setMsg('')
    try {
      const user = await createUser({ name, age: Number(age) })
      setMsg('Created: ' + JSON.stringify(user))
      setName('')
      setAge('')
    } catch (e) {
      setMsg('Error: ' + e.message)
    }
  }

  return (
    <form onSubmit={onSubmit} style={{display:'grid', gridTemplateColumns:'1fr 1fr auto', gap:8, alignItems:'center'}}>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
      <input placeholder="Age" type="number" value={age} onChange={e=>setAge(e.target.value)} required />
      <button type="submit">Create</button>
      {msg && <div style={{gridColumn:'1 / -1', color: msg.startsWith('Error') ? 'crimson' : 'green'}}>{msg}</div>}
    </form>
  )
}
