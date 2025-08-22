import React, { useEffect, useState } from 'react'
import { listUsers } from '../api.js'

export default function UserList() {
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')

  async function refresh() {
    try {
      setError('')
      const data = await listUsers()
      setUsers(Array.isArray(data) ? data : (data.items || []))
    } catch (e) {
      setError(String(e.message || e))
    }
  }

  useEffect(() => { refresh() }, [])

  return (
    <div style={{marginTop:12}}>
      <button onClick={refresh}>Refresh users</button>
      {error && <div style={{color:'crimson'}}>{error}</div>}
      <ul>
        {users.map(u => (
          <li key={u.id}>#{u.id} — {u.name} ({u.age})</li>
        ))}
      </ul>
    </div>
  )
}
