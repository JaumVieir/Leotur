const API_URL = 'https://backend-production-a5f4.up.railway.app'

function getHeaders() {
  const token = localStorage.getItem('token')
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

function getAuthHeader() {
  return { Authorization: `Bearer ${localStorage.getItem('token')}` }
}

export async function listarViagens() {
  const res = await fetch(`${API_URL}/viagens`, { headers: getHeaders() })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao listar viagens')
  return data
}

export async function buscarViagem(id) {
  const res = await fetch(`${API_URL}/viagens/${id}`, { headers: getHeaders() })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Viagem não encontrada')
  return data
}

export async function criarViagem(formData) {
  const res = await fetch(`${API_URL}/viagens`, {
    method: 'POST',
    headers: getAuthHeader(),
    body: formData,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao cadastrar viagem')
  return data
}

export async function editarViagem(id, formData) {
  const res = await fetch(`${API_URL}/viagens/${id}`, {
    method: 'PUT',
    headers: getAuthHeader(),
    body: formData,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao editar viagem')
  return data
}

export async function alterarStatus(id, status) {
  const res = await fetch(`${API_URL}/viagens/${id}/status`, {
    method: 'PATCH',
    headers: getHeaders(),
    body: JSON.stringify({ status }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao alterar status')
  return data
}

export async function listarOnibusAtivos() {
  const res = await fetch(`${API_URL}/onibus?ativo=true`, { headers: getHeaders() })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao listar ônibus')
  return data
}
