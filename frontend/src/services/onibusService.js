const API_URL = 'https://backend-production-a5f4.up.railway.app'

function getHeaders() {
  const token = localStorage.getItem('token')
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

export async function listarOnibus() {
  const res = await fetch(`${API_URL}/onibus`, { headers: getHeaders() })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao listar ônibus')
  return data
}

export async function buscarOnibus(id) {
  const res = await fetch(`${API_URL}/onibus/${id}`, { headers: getHeaders() })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Ônibus não encontrado')
  return data
}

export async function criarOnibus(dados) {
  const res = await fetch(`${API_URL}/onibus`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(dados),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao cadastrar ônibus')
  return data
}

export async function editarOnibus(id, dados) {
  const res = await fetch(`${API_URL}/onibus/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(dados),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao editar ônibus')
  return data
}

export async function desativarOnibus(id) {
  const res = await fetch(`${API_URL}/onibus/${id}/desativar`, {
    method: 'PATCH',
    headers: getHeaders(),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao desativar ônibus')
  return data
}
