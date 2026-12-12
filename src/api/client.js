const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export async function apiGet(path) {
  const res = await fetch(`${API_URL}${path}`)
  if (!res.ok) throw new Error(`API GET ${path} failed (${res.status})`)
  const json = await res.json()
  return json.data
}

export async function apiPost(path, body) {
  const res = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`API POST ${path} failed (${res.status})`)
  const json = await res.json()
  return json.data
}
