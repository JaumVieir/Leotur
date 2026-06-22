# Spec — TASK-005-onibus

## 1. Banco de Dados

### Migration

A tabela `onibus` existente precisa de 2 novos campos. Criar arquivo:

**`database/migrations/001_onibus_tipo_ativo.sql`**

```sql
ALTER TABLE onibus
  ADD COLUMN tipo VARCHAR(20) NOT NULL DEFAULT 'CONVENCIONAL'
    CHECK (tipo IN ('CONVENCIONAL','EXECUTIVO','SEMI_LEITO','LEITO','LEITO_CAMA')),
  ADD COLUMN ativo BOOLEAN NOT NULL DEFAULT true;
```

### Schema final de `onibus`

| Campo | Tipo | Restrição |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| identificador | VARCHAR(100) | NOT NULL |
| placa | VARCHAR(10) | NOT NULL UNIQUE |
| marca | VARCHAR(100) | NOT NULL |
| modelo | VARCHAR(100) | NOT NULL |
| tipo | VARCHAR(20) | NOT NULL CHECK (IN lista) |
| total_assentos | INTEGER | NOT NULL CHECK > 0 |
| ativo | BOOLEAN | NOT NULL DEFAULT true |
| criado_em | TIMESTAMP | DEFAULT NOW() |

---

## 2. Backend

### Novo middleware — `backend/src/middleware/adminAuth.js`

Valida que o usuário autenticado possui perfil ADMIN. Usado em conjunto com `auth.js` (primeiro `auth`, depois `adminAuth`).

Resposta em caso de negação: `403 { erro: 'Acesso restrito a administradores' }`

### Novo controller — `backend/src/controllers/onibusController.js`

Funções exportadas:

| Função | Método | Rota |
|---|---|---|
| `listar` | GET | `/onibus` |
| `buscarPorId` | GET | `/onibus/:id` |
| `criar` | POST | `/onibus` |
| `editar` | PUT | `/onibus/:id` |
| `desativar` | PATCH | `/onibus/:id/desativar` |

### Nova rota — `backend/src/routes/onibus.js`

Todas as rotas protegidas por `auth` + `adminAuth`.

```
GET    /onibus              → listar (suporta ?ativo=true para filtrar ativos)
GET    /onibus/:id          → buscarPorId
POST   /onibus              → criar
PUT    /onibus/:id          → editar
PATCH  /onibus/:id/desativar → desativar
```

### Alterar — `backend/src/app.js`

Registrar: `app.use('/onibus', onibusRoutes)`

---

## 3. Endpoints

### GET /onibus

**Headers:** `Authorization: Bearer <token>`

**Query params:** `ativo` (opcional) — se `true`, retorna apenas ônibus com `ativo = true`

**Response 200:**
```json
{
  "onibus": [
    {
      "id": 1,
      "identificador": "ONI-001",
      "placa": "ABC-1234",
      "marca": "Mercedes",
      "modelo": "O-400",
      "tipo": "EXECUTIVO",
      "total_assentos": 42,
      "ativo": true,
      "criado_em": "2026-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### GET /onibus/:id

**Headers:** `Authorization: Bearer <token>`

**Response 200:** objeto do ônibus (mesmo formato do item acima)

**Response 404:** `{ "erro": "Ônibus não encontrado" }`

---

### POST /onibus

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "identificador": "ONI-001",
  "placa": "ABC-1234",
  "marca": "Mercedes",
  "modelo": "O-400",
  "tipo": "EXECUTIVO",
  "total_assentos": 42
}
```

**Validações:**
- `identificador`, `placa`, `marca`, `modelo`, `tipo`, `total_assentos` — todos obrigatórios
- `tipo` deve ser um dos 5 valores permitidos
- `total_assentos` deve ser inteiro maior que 0
- `placa` deve ser única

**Response 201:** `{ "mensagem": "Ônibus cadastrado com sucesso", "onibus": { ...objeto } }`

**Response 400:** `{ "erro": "Todos os campos são obrigatórios" }`

**Response 400:** `{ "erro": "Tipo inválido" }`

**Response 409:** `{ "erro": "Placa já cadastrada" }`

---

### PUT /onibus/:id

**Headers:** `Authorization: Bearer <token>`

**Body:** mesmos campos do POST (todos obrigatórios)

**Validações:** mesmas do POST

**Response 200:** `{ "mensagem": "Ônibus atualizado com sucesso", "onibus": { ...objeto } }`

**Response 404:** `{ "erro": "Ônibus não encontrado" }`

**Response 409:** `{ "erro": "Placa já cadastrada" }`

---

### PATCH /onibus/:id/desativar

**Headers:** `Authorization: Bearer <token>`

**Response 200:** `{ "mensagem": "Ônibus desativado com sucesso" }`

**Response 404:** `{ "erro": "Ônibus não encontrado" }`

---

## 4. Frontend

### Novo serviço — `frontend/src/services/onibusService.js`

Funções:

| Função | Chamada |
|---|---|
| `listarOnibus()` | GET /onibus |
| `buscarOnibus(id)` | GET /onibus/:id |
| `criarOnibus(dados)` | POST /onibus |
| `editarOnibus(id, dados)` | PUT /onibus/:id |
| `desativarOnibus(id)` | PATCH /onibus/:id/desativar |

Todas as funções leem o token de `localStorage.getItem('token')` e enviam no header `Authorization`.

### Nova página — `frontend/src/pages/admin/OnibusLista.jsx`

- Exibe tabela com: identificador, placa, marca, modelo, tipo, total_assentos, status (Ativo / Inativo)
- Botão "Novo Ônibus" → navega para `/admin/onibus/novo`
- Botão "Editar" por linha → navega para `/admin/onibus/:id/editar`
- Botão "Desativar" por linha (apenas para ônibus ativos) → chama `desativarOnibus(id)` com confirmação
- Apenas ADMIN acessa — se perfil USER, redirecionar para `/`

### Nova página — `frontend/src/pages/admin/OnibusForm.jsx`

- Usada tanto para criação quanto edição (detecta pela presença do `:id` na URL)
- Campos: identificador, placa, marca, modelo, tipo (select com 5 opções), total_assentos
- Exibe erro em caso de falha (placa duplicada, campo vazio etc.)
- Ao salvar com sucesso, redireciona para `/admin/onibus`

### Alterar — `frontend/src/App.jsx`

Adicionar rotas:

```
/admin/onibus          → OnibusLista
/admin/onibus/novo     → OnibusForm
/admin/onibus/:id/editar → OnibusForm
```

---

## 5. Arquivos Alterados / Criados

| Arquivo | Ação |
|---|---|
| `database/migrations/001_onibus_tipo_ativo.sql` | Criar |
| `backend/src/middleware/adminAuth.js` | Criar |
| `backend/src/controllers/onibusController.js` | Criar |
| `backend/src/routes/onibus.js` | Criar |
| `backend/src/app.js` | Alterar |
| `frontend/src/services/onibusService.js` | Criar |
| `frontend/src/pages/admin/OnibusLista.jsx` | Criar |
| `frontend/src/pages/admin/OnibusForm.jsx` | Criar |
| `frontend/src/App.jsx` | Alterar |

---

## 6. Segurança

- Todas as rotas `/onibus` exigem token JWT válido (`auth`) + perfil ADMIN (`adminAuth`)
- Resposta de erro 403 genérica — não revela estrutura interna
- Placa única validada no banco (constraint) e tratada com erro 409
- `total_assentos` validado como inteiro positivo antes de inserir
- Token lido do `localStorage` no frontend — nunca hardcoded
