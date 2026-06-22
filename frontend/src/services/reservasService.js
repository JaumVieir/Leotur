const API_URL = 'https://backend-production-a5f4.up.railway.app'

function getHeaders() {
  const token = localStorage.getItem('token')
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

export async function criarReserva({ viagem_id, assentos }) {
  const res = await fetch(`${API_URL}/reservas`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ viagem_id, assentos }),
  })
  const data = await res.json()
  if (!res.ok) {
    const err = new Error(data.erro || 'Erro ao criar reserva')
    err.status = res.status
    throw err
  }
  return data
}

export async function listarMinhasReservas() {
  const res = await fetch(`${API_URL}/reservas/minhas`, { headers: getHeaders() })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao listar reservas')
  return data
}
