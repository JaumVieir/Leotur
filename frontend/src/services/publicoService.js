const API_URL = 'https://backend-production-a5f4.up.railway.app'

export async function buscarViagem(id) {
  const res = await fetch(`${API_URL}/publico/viagens/${id}`)
  const data = await res.json()
  if (!res.ok) {
    const err = new Error(data.erro || 'Erro ao buscar viagem')
    err.status = res.status
    throw err
  }
  return data
}

export async function listarAssentos(viagemId) {
  const res = await fetch(`${API_URL}/viagens/${viagemId}/assentos`)
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao buscar assentos')
  return data
}

export async function buscarSugestoes() {
  const res = await fetch(`${API_URL}/publico/sugestoes`)
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao buscar sugestões')
  return data
}

export async function listarViagensPublicas(params = {}) {
  const query = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      query.append(key, value)
    }
  })
  const qs = query.toString()
  const res = await fetch(`${API_URL}/publico/viagens${qs ? `?${qs}` : ''}`)
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao buscar viagens')
  return data
}
