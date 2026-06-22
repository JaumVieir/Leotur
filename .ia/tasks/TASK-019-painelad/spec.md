# Spec — TASK-019-painelad

## 1. Backend

Nenhuma alteração.

---

## 2. Novo arquivo — `frontend/src/pages/admin/PainelAdmin.jsx`

Estrutura do componente:

```jsx
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MapPin, Bus, LogOut } from 'lucide-react'
import logoLeotur from '../../assets/images/Login.png'

export default function PainelAdmin() {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const u = JSON.parse(localStorage.getItem('usuario') || '{}')
    if (!token || u.perfil !== 'ADMIN') {
      navigate('/login')
      return
    }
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
        <Link to="/admin/painel" className="viagens-nav-brand">
          <img src={logoLeotur} alt="LeoTur" className="nav-logo" />
          <span className="nav-brand-text">LEOTUR</span>
        </Link>
        <div className="viagens-nav-actions">
          <span className="nav-admin-badge">Admin</span>
          <button className="btn viagens-nav-btn" onClick={handleSair}>Sair</button>
        </div>
      </nav>

      <div className="painel-page">
        <div className="painel-header">
          <h1 className="painel-saudacao">Olá, {usuario.nome}</h1>
          <p className="painel-subtitulo">Painel Administrativo</p>
        </div>

        <div className="painel-cards">
          <Link to="/admin/viagens" className="painel-card">
            <MapPin size={28} strokeWidth={1.5} className="painel-card-icon" />
            <div className="painel-card-titulo">Viagens</div>
            <div className="painel-card-desc">Gerenciar viagens, status e assentos</div>
          </Link>

          <Link to="/admin/onibus" className="painel-card">
            <Bus size={28} strokeWidth={1.5} className="painel-card-icon" />
            <div className="painel-card-titulo">Ônibus</div>
            <div className="painel-card-desc">Gerenciar frota de ônibus</div>
          </Link>

          <button className="painel-card painel-card--sair" onClick={handleSair}>
            <LogOut size={28} strokeWidth={1.5} className="painel-card-icon" />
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

## 3. Alterações por arquivo

### 3.1 `frontend/src/App.jsx`

Adicionar import e rota:

```jsx
import PainelAdmin from './pages/admin/PainelAdmin'

// Na lista de rotas:
<Route path="/admin/painel" element={<PainelAdmin />} />
```

---

### 3.2 `frontend/src/pages/Login.jsx`

Alterar redirecionamento pós-login:

**Antes:**
```js
navigate(data.usuario?.perfil === 'ADMIN' ? '/admin/viagens' : '/painel')
```

**Depois:**
```js
navigate(data.usuario?.perfil === 'ADMIN' ? '/admin/painel' : '/painel')
```

---

### 3.3 `frontend/src/pages/Painel.jsx`

Adicionar guard de perfil no `useEffect`, após obter o usuário:

**Antes:**
```js
const u = JSON.parse(localStorage.getItem('usuario') || '{}')
setUsuario(u)
```

**Depois:**
```js
const u = JSON.parse(localStorage.getItem('usuario') || '{}')
if (u.perfil === 'ADMIN') {
  navigate('/admin/painel')
  return
}
setUsuario(u)
```

---

### 3.4 Nav nas páginas públicas — `ViagensPublicas.jsx` e `DetalhesViagem.jsx`

O JSX condicional do nav direito passa a diferenciar o perfil.

**Antes (quando logado):**
```jsx
<Link to="/painel" className="btn viagens-nav-btn-outline">Meu Painel</Link>
```

**Depois (quando logado):**
```jsx
{usuarioNav.perfil === 'ADMIN'
  ? <Link to="/admin/painel" className="btn viagens-nav-btn-outline">Painel Admin</Link>
  : <Link to="/painel" className="btn viagens-nav-btn-outline">Meu Painel</Link>
}
```

Aplicar o mesmo padrão em `MinhasReservas.jsx` por consistência.

---

### 3.5 Nav nas páginas admin — ViagensLista, OnibusLista, ViagensForm, OnibusForm

Cada página admin deve ganhar um nav. Padrão a adicionar:

**Estrutura do return:**

```jsx
// Antes:
return (
  <div className="admin-page">
    ...
  </div>
)

// Depois:
return (
  <>
    <nav className="viagens-nav">
      <Link to="/admin/painel" className="viagens-nav-brand">
        <img src={logoLeotur} alt="LeoTur" className="nav-logo" />
        <span className="nav-brand-text">LEOTUR</span>
      </Link>
      <div className="viagens-nav-actions">
        <span className="nav-admin-badge">Admin</span>
        <Link to="/admin/painel" className="btn viagens-nav-btn-outline">Painel Admin</Link>
        <button className="btn viagens-nav-btn" onClick={handleSair}>Sair</button>
      </div>
    </nav>
    <div className="admin-page">
      ...conteúdo original...
    </div>
  </>
)
```

**Imports a adicionar em cada página admin:**
- `logoLeotur`: `import logoLeotur from '../../assets/images/Login.png'`
- `Link` já importado em todas as páginas (`useNavigate, Link`)

**`handleSair` a adicionar em cada página admin:**
```js
function handleSair() {
  localStorage.removeItem('token')
  localStorage.removeItem('usuario')
  navigate('/')
}
```

**Páginas a alterar:**
| Arquivo | `Link` já importado | `useNavigate` já importado |
|---|---|---|
| `ViagensLista.jsx` | Sim | Sim |
| `OnibusLista.jsx` | Sim | Sim |
| `ViagensForm.jsx` | Não — adicionar | Sim |
| `OnibusForm.jsx` | Não — adicionar | Sim |

---

## 4. `frontend/src/index.css`

Adicionar estilo para o badge de admin no nav:

```css
.nav-admin-badge {
  font-size: 0.75rem;
  font-weight: 700;
  color: #fff;
  background: rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  padding: 0.2rem 0.65rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
```

---

## 5. Arquivos Alterados

| Arquivo | Ação |
|---|---|
| `frontend/src/pages/admin/PainelAdmin.jsx` | Criar |
| `frontend/src/App.jsx` | Alterar (import + rota) |
| `frontend/src/pages/Login.jsx` | Alterar (redirect ADMIN) |
| `frontend/src/pages/Painel.jsx` | Alterar (guard de perfil) |
| `frontend/src/pages/ViagensPublicas.jsx` | Alterar (nav por perfil) |
| `frontend/src/pages/DetalhesViagem.jsx` | Alterar (nav por perfil) |
| `frontend/src/pages/MinhasReservas.jsx` | Alterar (nav por perfil) |
| `frontend/src/pages/admin/ViagensLista.jsx` | Alterar (adicionar nav) |
| `frontend/src/pages/admin/OnibusLista.jsx` | Alterar (adicionar nav) |
| `frontend/src/pages/admin/ViagensForm.jsx` | Alterar (adicionar nav) |
| `frontend/src/pages/admin/OnibusForm.jsx` | Alterar (adicionar nav) |
| `frontend/src/index.css` | Alterar (.nav-admin-badge) |
