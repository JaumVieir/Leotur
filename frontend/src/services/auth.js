const API_URL = 'https://backend-production-a5f4.up.railway.app'

export async function login(email, senha) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao fazer login')
  return data
}

export async function cadastro(dados) {
  const res = await fetch(`${API_URL}/auth/cadastro`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao cadastrar')
  return data
}
