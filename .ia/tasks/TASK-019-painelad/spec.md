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

## 5. Responsividade — `frontend/src/index.css`

### 5.0 `@media (max-width: 640px)` — tabelas como cartões

As tabelas `ViagensLista` e `OnibusLista` possuem 8 colunas — ilegíveis num viewport de 375px mesmo com scroll horizontal.
Solução: transformar cada `<tr>` num cartão e cada `<td>` numa linha label + valor via `::before { content: attr(data-label) }`.

**Alterações no JSX (ViagensLista.jsx e OnibusLista.jsx):**
- Cada `<td>` recebe `data-label="NomeDaColuna"` (última `<td>` de ações recebe `data-label=""`)

**CSS adicionado:**
```css
.admin-table thead    → display: none
.admin-table,tbody,tr,td → display: block; width: 100%
.admin-table          → background/shadow/border-radius removidos
.admin-table tbody tr → card branco com border, border-radius: 12px, shadow
.admin-table tbody td → flex row; justify-content: space-between; ::before = data-label
.admin-table tbody td[data-label=""] → justify-content: flex-end; ::before oculto
.table-responsive     → overflow-x: visible (scroll removido — desnecessário no card view)
```

Resultado em 375px: cada viagem/ônibus é um cartão com labels cinza + valores à direita.

---

### 5.1 `@media (max-width: 767px)` — admin pages

```css
.admin-page       → padding reduzido: 1.25rem 1rem 2rem
.admin-header     → flex-wrap: wrap; gap: 0.75rem (evita overflow do botão Nova Viagem)
.admin-header h1  → font-size: 1.25rem
.admin-form-card  → max-width: 100%; padding: 1.25rem
.admin-form-actions → flex-direction: column-reverse; botões com width: 100%
.painel-page      → padding: 2rem 1rem
.painel-saudacao  → font-size: 1.4rem
```

### 5.2 `@media (max-width: 480px)` — nav compacto

```css
.nav-brand-text   → display: none  (oculta texto "LEOTUR" — logo permanece)
.nav-admin-badge  → display: none  (oculta badge "Admin")
.viagens-nav-btn,
.viagens-nav-btn-outline → padding e font-size reduzidos
```

Resultado: em telas ≤ 480 px o nav exibe apenas logo + botões de ação, sem overflow.

---

## 6. Arquivos Alterados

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
| `frontend/src/pages/admin/ViagensLista.jsx` | Alterar (data-label nos `<td>`) |
| `frontend/src/pages/admin/OnibusLista.jsx` | Alterar (data-label nos `<td>`) |
| `frontend/src/index.css` | Alterar (.nav-admin-badge + card-view tabelas + media queries responsivas) |
