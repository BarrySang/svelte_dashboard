const BASE = import.meta.env.VITE_API_BASE

export async function getCars() {
  const res = await fetch(`${BASE}/cars`)
  if (!res.ok) throw new Error('Failed to fetch cars')
  return res.json()
}

export async function createCar(data) {
  const res = await fetch(`${BASE}/cars`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Failed to create car')
  return res.json()
}

export async function updateCar(id, data) {
  const res = await fetch(`${BASE}/cars/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Failed to update car')
  return res.json()
}

export async function updateCarSpecs(id, specs) {
  const res = await fetch(`${BASE}/cars/${id}/specs`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(specs),
  })
  if (!res.ok) throw new Error('Failed to update specs')
  return res.json()
}

export async function deleteCar(id) {
  const res = await fetch(`${BASE}/cars/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete car')
}
