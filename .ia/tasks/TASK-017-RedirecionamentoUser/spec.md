# Spec — TASK-017-RedirecionamentoUser

## 1. Backend

Nenhuma alteração.

---

## 2. Frontend

### 2.1 Alterar — `frontend/src/pages/Login.jsx`

Substituir o redirecionamento fixo por redirecionamento baseado no perfil:

**Antes:**
```js
navigate('/viagens')
```

**Depois:**
```js
navigate(data.usuario?.perfil === 'ADMIN' ? '/admin/viagens' : '/painel')
```

---

### 2.2 Alterar — `frontend/src/App.jsx`

Importar e registrar a nova rota:

```jsx
import Painel from './pages/Painel'

// Adicionar dentro de <Routes>:
<Route path="/painel" element={<Painel />} />
```

---

### 2.3 Criar — `frontend/src/pages/Painel.jsx`

Estrutura completa do componente:

```jsx
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logoLeotur from '../assets/images/Login.png'

export default function Painel() {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState(null)
  const [mostrarDados, setMostrarDados] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login')
      return
    }
    const u = JSON.parse(localStorage.getItem('usuario') || '{}')
    setUsuario(u)
  }, [navigate])

  function handleSair() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    navigate('/')
  }

  if (!usuario) return null

  return (
    <div className="viagens-publicas">
      <nav className="viagens-nav">
        <Link to="/" className="viagens-nav-brand">
          <img src={logoLeotur} alt="LeoTur" className="nav-logo" />
          <span className="nav-brand-text">LEOTUR</span>
        </Link>
        <Link to="/viagens" className="btn viagens-nav-btn">Ver viagens</Link>
      </nav>

      <div className="painel-page">
        <div className="painel-header">
          <h1 className="painel-saudacao">Olá, {usuario.nome} 👋</h1>
          <p className="painel-subtitulo">O que você quer fazer hoje?</p>
        </div>

        <div className="painel-cards">

          <Link to="/viagens" className="painel-card">
            <div className="painel-card-icon">🔍</div>
            <div className="painel-card-titulo">Buscar viagens</div>
            <div className="painel-card-desc">Encontre e reserve sua próxima viagem</div>
          </Link>

          <Link to="/minhas-reservas" className="painel-card">
            <div className="painel-card-icon">🎫</div>
            <div className="painel-card-titulo">Minhas reservas</div>
            <div className="painel-card-desc">Veja e acompanhe suas reservas</div>
          </Link>

          <div
            className={`painel-card ${mostrarDados ? 'painel-card--ativo' : ''}`}
            onClick={() => setMostrarDados(v => !v)}
            style={{ cursor: 'pointer' }}
          >
            <div className="painel-card-icon">👤</div>
            <div className="painel-card-titulo">Meus dados</div>
            {mostrarDados ? (
              <div className="painel-dados">
                <p><span className="painel-dados-label">Nome</span>{usuario.nome}</p>
                <p><span className="painel-dados-label">E-mail</span>{usuario.email}</p>
              </div>
            ) : (
              <div className="painel-card-desc">Veja seus dados cadastrais</div>
            )}
          </div>

          <button className="painel-card painel-card--sair" onClick={handleSair}>
            <div className="painel-card-icon">🚪</div>
            <div className="painel-card-titulo">Sair</div>
            <div className="painel-card-desc">Encerrar sessão</div>
          </button>

        </div>
      </div>
    </div>
  )
}
```

---

### 2.4 Alterar — `frontend/src/pages/MinhasReservas.jsx`

Adicionar link de volta ao painel no nav:

**Antes:**
```jsx
<Link to="/viagens" className="btn viagens-nav-btn">Ver viagens</Link>
```

**Depois:**
```jsx
<Link to="/painel" className="btn viagens-nav-btn-outline">Meu painel</Link>
<Link to="/viagens" className="btn viagens-nav-btn">Ver viagens</Link>
```

---

### 2.5 Alterar — `frontend/src/index.css`

Adicionar estilos do painel ao final do arquivo:

```css
/* Painel do Usuário */

.painel-page {
  max-width: 860px;
  margin: 0 auto;
  padding: 3rem 2rem;
}

.painel-header {
  margin-bottom: 2.5rem;
}

.painel-saudacao {
  font-size: 1.75rem;
  font-weight: 700;
  color: #0d1b2a;
  margin-bottom: 0.35rem;
}

.painel-subtitulo {
  color: #6b7280;
  font-size: 1rem;
}

.painel-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.painel-card {
  background: #fff;
  border: 1.5px solid #e5e7eb;
  border-radius: 14px;
  padding: 1.75rem;
  text-decoration: none;
  color: #111827;
  transition: box-shadow 0.2s, border-color 0.2s;
  display: block;
  text-align: left;
}

.painel-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  border-color: #1d4ed8;
  color: #111827;
  text-decoration: none;
}

.painel-card--ativo {
  border-color: #1d4ed8;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.painel-card--sair {
  background: #fff;
  border: 1.5px solid #e5e7eb;
  border-radius: 14px;
  padding: 1.75rem;
  width: 100%;
  cursor: pointer;
}

.painel-card--sair:hover {
  border-color: #dc2626;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.painel-card--sair:hover .painel-card-titulo {
  color: #dc2626;
}

.painel-card-icon {
  font-size: 1.75rem;
  margin-bottom: 0.75rem;
}

.painel-card-titulo {
  font-size: 1rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.35rem;
}

.painel-card-desc {
  font-size: 0.875rem;
  color: #6b7280;
}

.painel-dados {
  margin-top: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.painel-dados p {
  font-size: 0.9rem;
  color: #374151;
  margin: 0;
}

.painel-dados-label {
  font-size: 0.7rem;
  font-weight: 600;
  color: #9ca3af;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: block;
  margin-bottom: 0.1rem;
}

@media (max-width: 600px) {
  .painel-cards {
    grid-template-columns: 1fr;
  }
}
```

---

## 3. Arquivos Alterados / Criados

| Arquivo | Ação |
|---|---|
| `frontend/src/pages/Painel.jsx` | Criar |
| `frontend/src/pages/Login.jsx` | Alterar (navigate por perfil) |
| `frontend/src/App.jsx` | Alterar (rota `/painel`) |
| `frontend/src/pages/MinhasReservas.jsx` | Alterar (link ao painel no nav) |
| `frontend/src/index.css` | Alterar (estilos do painel) |

---

## 4. Sem alterações

- Backend
- Banco de dados
- Páginas admin
- ViagensPublicas, DetalhesViagem
