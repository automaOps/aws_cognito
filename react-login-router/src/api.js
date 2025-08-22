// src/api.js
const headers = { 'Content-Type': 'application/json' }

export async function listUsers() {
  const r = await fetch('/api/users')
  if (!r.ok) throw new Error('Failed to fetch users')
  return r.json()
}

export async function createUser(payload) {
  const r = await fetch('/api/users', { method:'POST', headers, body: JSON.stringify(payload) })
  if (!r.ok) throw new Error('Failed to create user')
  return r.json()
}

export async function createLocation(payload) {
  const r = await fetch('/api/user-locations', { method:'POST', headers, body: JSON.stringify(payload) })
  if (!r.ok) throw new Error('Failed to create location')
  return r.json()
}

export async function createProfession(payload) {
  const r = await fetch('/api/user-professions', { method:'POST', headers, body: JSON.stringify(payload) })
  if (!r.ok) throw new Error('Failed to create profession')
  return r.json()
}
