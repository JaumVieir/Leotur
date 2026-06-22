# Spec — TASK-013-UXRefinamento

## 1. Banco de Dados

Nenhuma alteração.

---

## 2. Backend

### Alterar — `backend/src/controllers/publicoController.js`

**Remover** a constante `ORDENS_VALIDAS` (linhas 3–8 — não será mais usada).

**Alterar** a função `listarPublico`:

Remover do destructuring:
```js
// Antes:
const { origem, destino, data_de, preco_min, preco_max, tipo, ordem } = req.query

// Depois:
const { origem, destino, data_de } = req.query
```

Remover os três blocos condicionais de `preco_min`, `preco_max` e `tipo`:
```js
// Remover completamente:
if (preco_min) {
  params.push(Number(preco_min))
  conditions.push(`v.preco >= $${params.length}`)
}
if (preco_max) {
  params.push(Number(preco_max))
  conditions.push(`v.preco <= $${params.length}`)
}
if (tipo) {
  params.push(tipo)
  conditions.push(`o.tipo = $${params.length}`)
}
```

Substituir a linha de ordenação dinâmica por ordenação fixa:
```js
// Antes:
const orderBy = ORDENS_VALIDAS[ordem] || ORDENS_VALIDAS.data_asc

// Depois: linha removida — ORDER BY fixo na query abaixo
```

Alterar a query para usar `ORDER BY` fixo:
```js
// Antes:
ORDER BY ${orderBy}

// Depois:
ORDER BY v.data ASC, v.horario ASC
```

---

## 3. Frontend

### Alterar — `frontend/src/pages/ViagensPublicas.jsx`

**Remover** a constante `TIPOS` (linha 5 — array de tipos de ônibus).

Manter `TIPO_LABELS` — ainda usado nos cards de viagem para exibir o tipo formatado.

**Alterar** `FORM_VAZIO` — remover as chaves `preco_min`, `preco_max`, `tipo` e `ordem`:

```js
// Antes:
const FORM_VAZIO = {
  origem: '',
  destino: '',
  data_de: '',
  preco_min: '',
  preco_max: '',
  tipo: '',
  ordem: 'data_asc',
}

// Depois:
const FORM_VAZIO = {
  origem: '',
  destino: '',
  data_de: '',
}
```

**Remover** do JSX os quatro blocos de coluna abaixo do campo "Data a partir de":

- `col-md-3` com select de tipo de ônibus (linhas 185–198)
- `col-md-2` com input `preco_min` (linhas 200–212)
- `col-md-2` com input `preco_max` (linhas 214–226)
- `col-md-3` com select de ordenação (linhas 228–241)

**Ajustar** a coluna dos botões de `col-md-2` para `col-md-4` para ocupar o espaço liberado e manter alinhamento visual com os demais campos:

```jsx
// Antes:
<div className="col-md-2 col-sm-12 d-flex align-items-end gap-2">

// Depois:
<div className="col-md-4 col-sm-12 d-flex align-items-end gap-2">
```

O resultado final do grid será:

| Campo | Largura |
|---|---|
| Origem (com autocomplete) | `col-md-4` |
| Destino (com autocomplete) | `col-md-4` |
| Data a partir de | `col-md-4` |
| Botões Limpar / Buscar | `col-md-4` |

---

## 4. Arquivos Alterados

| Arquivo | Ação |
|---|---|
| `backend/src/controllers/publicoController.js` | Alterar — remover `ORDENS_VALIDAS`, fixar `ORDER BY`, remover handling de `preco_min`, `preco_max`, `tipo`, `ordem` |
| `frontend/src/pages/ViagensPublicas.jsx` | Alterar — remover `TIPOS`, simplificar `FORM_VAZIO`, remover 4 blocos do formulário, ajustar coluna dos botões |

---

## 5. Segurança

Sem impacto de segurança. Apenas remoção de parâmetros aceitos pelo backend — a redução de superfície é positiva.
