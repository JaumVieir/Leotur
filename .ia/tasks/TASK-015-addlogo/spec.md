# Spec — TASK-015-addlogo

## 1. Backend

Nenhuma alteração. Task exclusivamente frontend.

---

## 2. Asset

| Arquivo | Status |
|---|---|
| `frontend/src/assets/images/Login.png` | Já existe — apenas importar nos componentes |

---

## 3. Frontend

### Importação do arquivo de logo

Em cada componente alterado, adicionar no topo:

```js
import logoLeotur from '../assets/images/Login.png'
// ou com caminho relativo correto conforme a profundidade do arquivo
```

| Componente | Caminho relativo para o asset |
|---|---|
| `ViagensPublicas.jsx` | `'../assets/images/Login.png'` |
| `DetalhesViagem.jsx` | `'../assets/images/Login.png'` |
| `MinhasReservas.jsx` | `'../assets/images/Login.png'` |
| `Login.jsx` | `'../assets/images/Login.png'` |
| `Cadastro.jsx` | `'../assets/images/Login.png'` |

---

### Alterar — `frontend/src/pages/ViagensPublicas.jsx`

**Antes:**
```jsx
<span className="viagens-nav-brand">LeoTur</span>
```

**Depois:**
```jsx
<Link to="/" className="viagens-nav-brand">
  <img src={logoLeotur} alt="LeoTur" className="nav-logo" />
</Link>
```

`Link` já está importado neste componente.

---

### Alterar — `frontend/src/pages/DetalhesViagem.jsx`

**Antes:**
```jsx
<span className="viagens-nav-brand">LeoTur</span>
```

**Depois:**
```jsx
<Link to="/" className="viagens-nav-brand">
  <img src={logoLeotur} alt="LeoTur" className="nav-logo" />
</Link>
```

`Link` já está importado neste componente.

---

### Alterar — `frontend/src/pages/MinhasReservas.jsx`

**Antes:**
```jsx
<span className="viagens-nav-brand">LeoTur</span>
```

**Depois:**
```jsx
<Link to="/" className="viagens-nav-brand">
  <img src={logoLeotur} alt="LeoTur" className="nav-logo" />
</Link>
```

`Link` já está importado neste componente.

---

### Alterar — `frontend/src/pages/Login.jsx`

**Antes:**
```jsx
<div className="auth-panel-brand">
  <h1>LeoTur</h1>
  <p>Sua próxima viagem começa aqui</p>
  <div className="auth-brand-deco">
    <span /><span /><span /><span /><span />
  </div>
</div>
```

**Depois:**
```jsx
<div className="auth-panel-brand">
  <img src={logoLeotur} alt="LeoTur" className="auth-logo" />
  <p>Sua próxima viagem começa aqui</p>
  <div className="auth-brand-deco">
    <span /><span /><span /><span /><span />
  </div>
</div>
```

---

### Alterar — `frontend/src/pages/Cadastro.jsx`

**Antes:**
```jsx
<div className="auth-panel-brand">
  <h1>LeoTur</h1>
  <p>Viaje com conforto e segurança</p>
  <div className="auth-brand-deco">
    <span /><span /><span /><span /><span />
  </div>
</div>
```

**Depois:**
```jsx
<div className="auth-panel-brand">
  <img src={logoLeotur} alt="LeoTur" className="auth-logo" />
  <p>Viaje com conforto e segurança</p>
  <div className="auth-brand-deco">
    <span /><span /><span /><span /><span />
  </div>
</div>
```

---

### Alterar — `frontend/src/index.css`

#### `.viagens-nav-brand` — transformar de estilo de texto para container de link

**Antes:**
```css
.viagens-nav-brand {
  font-size: 1.4rem;
  font-weight: 800;
  color: #fff;
  letter-spacing: -0.5px;
}
```

**Depois:**
```css
.viagens-nav-brand {
  display: flex;
  align-items: center;
  text-decoration: none;
}
```

#### Nova classe `.nav-logo` — logo no menu

```css
.nav-logo {
  height: 36px;
  width: auto;
  display: block;
}
```

#### Nova classe `.auth-logo` — logo no painel de autenticação

```css
.auth-logo {
  max-width: 200px;
  width: 100%;
  height: auto;
  position: relative;
}
```

Nota: `.auth-panel-brand` já possui `display: none` em `@media (max-width: 991px)` — a logo no painel de auth não precisa de regra responsiva adicional.

---

## 4. Arquivos Alterados

| Arquivo | Ação |
|---|---|
| `frontend/src/pages/ViagensPublicas.jsx` | Alterar (import logo + nav-brand) |
| `frontend/src/pages/DetalhesViagem.jsx` | Alterar (import logo + nav-brand) |
| `frontend/src/pages/MinhasReservas.jsx` | Alterar (import logo + nav-brand) |
| `frontend/src/pages/Login.jsx` | Alterar (import logo + substituir h1 por img) |
| `frontend/src/pages/Cadastro.jsx` | Alterar (import logo + substituir h1 por img) |
| `frontend/src/index.css` | Alterar (viagens-nav-brand, + nav-logo, + auth-logo) |

---

## 5. Sem alterações

- Backend
- Banco de dados
- Services
- Páginas admin
- Lógica de formulários e navegação
