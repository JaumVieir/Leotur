# Spec — TASK-007-listagemviagens

## 1. Banco de Dados

Nenhuma migration necessária. As tabelas `viagens` e `onibus` já possuem todos os campos exigidos.

---

## 2. Backend

### Nova rota pública — `backend/src/routes/publico.js`

Sem middleware de autenticação. Rota registrada em `/publico`.

```
GET /publico/viagens → listarPublico
```

### Nova função no controller — `backend/src/controllers/publicoController.js`

Função `listarPublico`:

- Filtra fixo: `viagens.status = 'ATIVA'`
- JOIN com `onibus` para expor `tipo` e `total_assentos`
- Suporta query params opcionais para pesquisa, filtros e ordenação

### Alterar — `backend/src/app.js`

Registrar: `app.use('/publico', publicoRoutes)`

---

## 3. Endpoint

### GET /publico/viagens

**Autenticação:** nenhuma

**Query params (todos opcionais):**

| Param | Tipo | Descrição |
|---|---|---|
| `origem` | string | Busca parcial, case-insensitive |
| `destino` | string | Busca parcial, case-insensitive |
| `data_de` | date (YYYY-MM-DD) | Viagens a partir desta data |
| `preco_min` | number | Preço mínimo |
| `preco_max` | number | Preço máximo |
| `tipo` | string | Tipo do ônibus (valor exato) |
| `ordem` | string | `data_asc` (padrão), `data_desc`, `preco_asc`, `preco_desc` |

**Response 200:**
```json
{
  "viagens": [
    {
      "id": 1,
      "origem": "São Paulo",
      "destino": "Rio de Janeiro",
      "data": "2026-07-10",
      "horario": "08:00:00",
      "preco": "150.00",
      "tipo_onibus": "EXECUTIVO",
      "assentos_disponiveis": 42
    }
  ]
}
```

**Campos retornados:**

| Campo | Fonte |
|---|---|
| id | viagens.id |
| origem | viagens.origem |
| destino | viagens.destino |
| data | viagens.data |
| horario | viagens.horario |
| preco | viagens.preco |
| tipo_onibus | onibus.tipo |
| assentos_disponiveis | onibus.total_assentos |

**Nota:** `assentos_disponiveis` = `onibus.total_assentos` enquanto reservas não existem.

**Campos não retornados:** `onibus_id`, `status`, `criado_em`, dados internos do ônibus (placa, marca, modelo, identificador).

---

## 4. Lógica de filtros no backend (SQL dinâmico)

A query base:
```sql
SELECT v.id, v.origem, v.destino, v.data, v.horario, v.preco,
       o.tipo AS tipo_onibus, o.total_assentos AS assentos_disponiveis
FROM viagens v
JOIN onibus o ON o.id = v.onibus_id
WHERE v.status = 'ATIVA'
```

Condições adicionadas dinamicamente conforme params recebidos:

| Param | Condição SQL |
|---|---|
| `origem` | `AND v.origem ILIKE $n` (valor: `%origem%`) |
| `destino` | `AND v.destino ILIKE $n` (valor: `%destino%`) |
| `data_de` | `AND v.data >= $n` |
| `preco_min` | `AND v.preco >= $n` |
| `preco_max` | `AND v.preco <= $n` |
| `tipo` | `AND o.tipo = $n` |

Ordenação conforme `ordem`:

| Valor | ORDER BY |
|---|---|
| `data_asc` (padrão) | `v.data ASC, v.horario ASC` |
| `data_desc` | `v.data DESC, v.horario DESC` |
| `preco_asc` | `v.preco ASC` |
| `preco_desc` | `v.preco DESC` |

---

## 5. Frontend

### Nova página — `frontend/src/pages/ViagensPublicas.jsx`

- Acessível em `/viagens` sem autenticação
- Ao montar, chama `GET /publico/viagens` e exibe resultados
- Campos de pesquisa: `origem` e `destino` (texto livre)
- Campos de filtro: `data_de` (date picker), `preco_min`, `preco_max`, `tipo` (select com 5 opções + "Todos")
- Select de ordenação: Data (mais próxima), Data (mais distante), Menor preço, Maior preço
- Botão "Buscar" dispara nova requisição com params atuais
- Botão "Limpar filtros" reseta todos os campos e recarrega
- Lista de cards responsivos com os campos especificados
- Mensagem "Nenhuma viagem encontrada" quando resultado vazio

### Layout dos cards

Cada card exibe:
- Rota: `Origem → Destino` (destaque visual)
- Data e horário
- Tipo do ônibus
- Assentos disponíveis
- Preço (destaque visual)

### Novo serviço — `frontend/src/services/publicoService.js`

```js
export async function listarViagensPublicas(params) // GET /publico/viagens?...
```

Monta a query string com os params fornecidos (omite params vazios).

### Alterar — `frontend/src/App.jsx`

Adicionar rota pública:

```
/viagens → ViagensPublicas
```

Rota não requer autenticação — sem guard.

---

## 6. Arquivos Alterados / Criados

| Arquivo | Ação |
|---|---|
| `backend/src/controllers/publicoController.js` | Criar |
| `backend/src/routes/publico.js` | Criar |
| `backend/src/app.js` | Alterar |
| `frontend/src/services/publicoService.js` | Criar |
| `frontend/src/pages/ViagensPublicas.jsx` | Criar |
| `frontend/src/App.jsx` | Alterar |

---

## 7. Segurança

- Rota `/publico/viagens` não requer token — intencional e documentado
- Filtro `status = 'ATIVA'` aplicado no backend — cliente não pode sobrescrever
- Campos internos (placa, marca, modelo) não são retornados
- Params de filtro sanitizados via query parametrizada (sem SQL injection)
- Valores inválidos em `ordem` ignorados — usar padrão `data_asc`
