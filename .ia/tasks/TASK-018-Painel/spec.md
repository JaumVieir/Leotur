# Spec — TASK-018-Painel

## 1. Backend

Nenhuma alteração.

---

## 2. Dependência

Instalar biblioteca de ícones no frontend:

```bash
npm install lucide-react
```

Ícones utilizados:

| Emoji atual | Ícone Lucide | Import |
|---|---|---|
| 🔍 | `Search` | `import { Search } from 'lucide-react'` |
| 🎫 | `Ticket` | `import { Ticket } from 'lucide-react'` |
| 👤 | `User` | `import { User } from 'lucide-react'` |
| 🚪 | `LogOut` | `import { LogOut } from 'lucide-react'` |

---

## 3. Padrão de nav autenticado

Padrão a aplicar nas **4 páginas** com nav (`ViagensPublicas`, `DetalhesViagem`, `MinhasReservas`, `Painel`):

### Leitura de auth (síncrona, sem useEffect)

Adicionar no corpo do componente, antes do return:

```js
const token = localStorage.getItem('token')
const usuarioNav = token ? JSON.parse(localStorage.getItem('usuario') || 'null') : null
```

### Função de logout no nav

```js
function handleSair() {
  localStorage.removeItem('token')
  localStorage.removeItem('usuario')
  navigate('/')
}
```

### JSX do lado direito do nav

```jsx
{usuarioNav ? (
  <div className="viagens-nav-actions">
    <span className="nav-usuario-nome">Olá, {usuarioNav.nome}</span>
    <Link to="/painel" className="btn viagens-nav-btn-outline">Meu Painel</Link>
    <button className="btn viagens-nav-btn" onClick={handleSair}>Sair</button>
  </div>
) : (
  <div className="viagens-nav-actions">
    <Link to="/cadastro" className="btn viagens-nav-btn-outline">Cadastro</Link>
    <Link to="/login" className="btn viagens-nav-btn">Entrar</Link>
  </div>
)}
```

---

## 4. Alterações por arquivo

### 4.1 `frontend/src/pages/ViagensPublicas.jsx`

- Adicionar `useNavigate` ao import do react-router-dom
- Adicionar `const navigate = useNavigate()` no componente
- Adicionar leitura de auth e `handleSair` (padrão acima)
- Substituir `<div className="viagens-nav-actions">` fixo pelo JSX condicional

**Antes:**
```jsx
import { Link } from 'react-router-dom'
```
**Depois:**
```jsx
import { Link, useNavigate } from 'react-router-dom'
```

---

### 4.2 `frontend/src/pages/DetalhesViagem.jsx`

- `useNavigate` já importado
- Adicionar leitura de auth e `handleSair` (padrão acima)
- Substituir nav direito fixo (`<Link to="/login">Entrar</Link>`) pelo JSX condicional

---

### 4.3 `frontend/src/pages/MinhasReservas.jsx`

- `useNavigate` já importado
- Adicionar leitura de auth e `handleSair` (padrão acima)
- Substituir nav direito atual ("`Meu painel`" + "`Ver viagens`") pelo JSX condicional
  - Quando logado: `Olá, [nome]` + `Meu Painel` + `Sair`
  - Nota: `MinhasReservas` é página protegida — `usuarioNav` será sempre preenchido em uso normal, mas o condicional é mantido para consistência

---

### 4.4 `frontend/src/pages/Painel.jsx`

**Ícones no painel (US-01):**

- Importar ícones Lucide: `Search`, `Ticket`, `User`, `LogOut`
- Substituir `<div className="painel-card-icon">emoji</div>` por `<NomeIcone size={28} strokeWidth={1.5} />`
- Remover `👋` da saudação — texto fica: `Olá, {usuario.nome}`

**Nav autenticado (US-02):**

- Adicionar leitura de auth e `handleSair` no padrão acima
- Substituir nav direito fixo ("`Ver viagens`") pelo JSX condicional
- `handleSair` já existe no Painel — reaproveitar a função existente para o nav também

**Antes (cards com emojis):**
```jsx
<div className="painel-card-icon">🔍</div>
<div className="painel-card-icon">🎫</div>
<div className="painel-card-icon">👤</div>
<div className="painel-card-icon">🚪</div>
```

**Depois (ícones Lucide):**
```jsx
<Search size={28} strokeWidth={1.5} className="painel-card-icon" />
<Ticket size={28} strokeWidth={1.5} className="painel-card-icon" />
<User size={28} strokeWidth={1.5} className="painel-card-icon" />
<LogOut size={28} strokeWidth={1.5} className="painel-card-icon" />
```

---

### 4.5 `frontend/src/index.css`

Adicionar estilo para o nome do usuário no nav:

```css
.nav-usuario-nome {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
}
```

Ajustar `.painel-card-icon` para ícone SVG (era dimensionado para emoji):

```css
/* Antes */
.painel-card-icon {
  font-size: 1.75rem;
  margin-bottom: 0.75rem;
}

/* Depois */
.painel-card-icon {
  margin-bottom: 0.75rem;
  color: #1d4ed8;
  display: block;
}
```

---

## 5. Arquivos Alterados

| Arquivo | Ação |
|---|---|
| `frontend/src/pages/ViagensPublicas.jsx` | Alterar (useNavigate + nav condicional) |
| `frontend/src/pages/DetalhesViagem.jsx` | Alterar (nav condicional) |
| `frontend/src/pages/MinhasReservas.jsx` | Alterar (nav condicional) |
| `frontend/src/pages/Painel.jsx` | Alterar (ícones Lucide + nav condicional) |
| `frontend/src/index.css` | Alterar (nav-usuario-nome + painel-card-icon) |
| `frontend/package.json` | Alterar (lucide-react instalado) |
