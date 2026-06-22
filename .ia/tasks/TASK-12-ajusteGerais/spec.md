# Spec — TASK-012-ajusteGerais

## 1. Banco de Dados

Nenhuma alteração de schema. Nova query de leitura apenas.

---

## 2. Backend

### Alterar — `backend/src/controllers/publicoController.js`

Adicionar função `sugestoes`:

```js
async function sugestoes(req, res)
```

**Lógica:**

```sql
SELECT DISTINCT origem FROM viagens WHERE status = 'ATIVA' ORDER BY origem ASC
SELECT DISTINCT destino FROM viagens WHERE status = 'ATIVA' ORDER BY destino ASC
```

Executar as duas queries em paralelo (`Promise.all`).

**Resposta 200:**

```json
{
  "origens": ["Curitiba", "São Paulo", ...],
  "destinos": ["Florianópolis", "Rio de Janeiro", ...]
}
```

**Resposta 500:** `{ "erro": "Erro interno do servidor" }`

---

### Alterar — `backend/src/routes/publico.js`

Adicionar rota:

```js
router.get('/sugestoes', sugestoes)
```

Rota pública — sem middleware de autenticação.

---

## 3. Frontend

### Alterar — `frontend/src/App.jsx`

Substituir a rota `/`:

```jsx
// Antes:
<Route path="/" element={<Navigate to="/login" replace />} />

// Depois:
<Route path="/" element={<ViagensPublicas />} />
```

A rota `/viagens` permanece inalterada — continua renderizando `<ViagensPublicas />`.

---

### Alterar — `frontend/src/services/publicoService.js`

Adicionar função:

```js
export async function buscarSugestoes()
// GET /publico/sugestoes
// Sem token (rota pública)
// Retorna { origens: string[], destinos: string[] }
```

---

### Alterar — `frontend/src/pages/ViagensPublicas.jsx`

#### Header — adicionar link "Cadastro"

```jsx
// Antes:
<Link to="/login" className="btn viagens-nav-btn">Entrar</Link>

// Depois:
<Link to="/cadastro" className="btn viagens-nav-btn-outline">Cadastro</Link>
<Link to="/login" className="btn viagens-nav-btn">Entrar</Link>
```

#### Novos estados

| Estado | Tipo | Descrição |
|---|---|---|
| `sugestoesOrigens` | `string[]` | Lista completa de origens vindas da API |
| `sugestoesDestinos` | `string[]` | Lista completa de destinos vindas da API |
| `mostrarSugestoesOrigem` | `boolean` | Controla visibilidade do dropdown de origem |
| `mostrarSugestoesDestino` | `boolean` | Controla visibilidade do dropdown de destino |

#### Carregamento de sugestões

No `useEffect` de montagem (junto ao fetch inicial de viagens):

```js
buscarSugestoes()
  .then(data => {
    setSugestoesOrigens(data.origens)
    setSugestoesDestinos(data.destinos)
  })
  .catch(() => {}) // falha silenciosa — sugestões são auxiliares
```

#### Componente de campo com autocomplete

Substituir os `<input>` de origem e destino por um padrão de campo com dropdown. Aplicar o mesmo padrão para ambos os campos.

**Estrutura HTML do campo origem (idem para destino):**

```jsx
<div className="filtros-autocomplete-wrapper">
  <input
    type="text"
    name="origem"
    className="form-control filtros-input"
    placeholder="Ex: São Paulo"
    value={filtros.origem}
    onChange={handleChange}
    onFocus={() => setMostrarSugestoesOrigem(true)}
    onBlur={() => setTimeout(() => setMostrarSugestoesOrigem(false), 150)}
    onKeyDown={e => { if (e.key === 'Escape') setMostrarSugestoesOrigem(false) }}
    autoComplete="off"
  />
  {mostrarSugestoesOrigem && sugestoesOrigemFiltradas.length > 0 && (
    <ul className="filtros-sugestoes">
      {sugestoesOrigemFiltradas.map(s => (
        <li
          key={s}
          className="filtros-sugestao-item"
          onMouseDown={() => {
            setFiltros(f => ({ ...f, origem: s }))
            setMostrarSugestoesOrigem(false)
          }}
        >
          {s}
        </li>
      ))}
    </ul>
  )}
</div>
```

**Listas filtradas (derivadas, não estado):**

```js
const sugestoesOrigemFiltradas = sugestoesOrigens.filter(o =>
  o.toLowerCase().includes(filtros.origem.toLowerCase())
)

const sugestoesDestinoFiltradas = sugestoesDestinos.filter(d =>
  d.toLowerCase().includes(filtros.destino.toLowerCase())
)
```

**Notas de comportamento:**
- `onBlur` usa `setTimeout(150ms)` para permitir que o `onMouseDown` da sugestão dispare antes do fechamento
- `onMouseDown` (não `onClick`) na sugestão garante que o evento ocorre antes do `onBlur`
- Se `filtros.origem` estiver vazio, todas as sugestões são exibidas (filter retorna todas)
- Se nenhuma sugestão corresponder, o dropdown não é exibido (`length > 0`)

#### CSS — novas classes em `frontend/src/index.css` ou arquivo CSS existente de viagens

| Classe | Aplicação |
|---|---|
| `.filtros-autocomplete-wrapper` | `position: relative` — âncora para o dropdown absoluto |
| `.filtros-sugestoes` | Lista dropdown: `position: absolute`, `z-index: 100`, fundo branco, borda, `max-height: 200px`, `overflow-y: auto`, `width: 100%`, `list-style: none`, `padding: 0`, `margin: 0` |
| `.filtros-sugestao-item` | Item da lista: `padding: 0.5rem 0.75rem`, `cursor: pointer` |
| `.filtros-sugestao-item:hover` | Fundo levemente destacado (`#f1f5f9`) |
| `.viagens-nav-btn-outline` | Botão "Cadastro" com estilo outline (borda visível, fundo transparente) |

---

## 4. Arquivos Alterados / Criados

| Arquivo | Ação |
|---|---|
| `backend/src/controllers/publicoController.js` | Alterar — adicionar função `sugestoes` |
| `backend/src/routes/publico.js` | Alterar — adicionar `GET /sugestoes` |
| `frontend/src/App.jsx` | Alterar — `/` renderiza `<ViagensPublicas />` |
| `frontend/src/services/publicoService.js` | Alterar — adicionar `buscarSugestoes()` |
| `frontend/src/pages/ViagensPublicas.jsx` | Alterar — header + autocomplete origem/destino |

CSS pode ser adicionado ao arquivo de estilos já utilizado por `ViagensPublicas` (verificar qual CSS está em uso).

---

## 5. Segurança

- `GET /publico/sugestoes` é rota pública — sem token, sem dados sensíveis, retorna apenas strings de origens e destinos
- Filtragem das sugestões ocorre no frontend — sem input do usuário enviado para queries de sugestão
- Os filtros de busca (`GET /publico/viagens`) já usam queries parametrizadas (`$1, $2...`) — sem alteração necessária
