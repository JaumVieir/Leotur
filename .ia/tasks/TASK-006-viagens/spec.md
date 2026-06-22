# Spec — TASK-006-viagens

## 1. Banco de Dados

Nenhuma migration necessária. A tabela `viagens` já possui todos os campos exigidos:

| Campo | Tipo | Restrição |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| onibus_id | INTEGER | NOT NULL REFERENCES onibus(id) |
| origem | VARCHAR(255) | NOT NULL |
| destino | VARCHAR(255) | NOT NULL |
| data | DATE | NOT NULL |
| horario | TIME | NOT NULL |
| preco | NUMERIC(10,2) | NOT NULL |
| status | VARCHAR(20) | NOT NULL DEFAULT 'ATIVA' CHECK (IN lista) |
| criado_em | TIMESTAMP | DEFAULT NOW() |

---

## 2. Backend

### Novo controller — `backend/src/controllers/viagensController.js`

Funções exportadas:

| Função | Método | Rota |
|---|---|---|
| `listar` | GET | `/viagens` |
| `buscarPorId` | GET | `/viagens/:id` |
| `criar` | POST | `/viagens` |
| `editar` | PUT | `/viagens/:id` |
| `alterarStatus` | PATCH | `/viagens/:id/status` |

### Nova rota — `backend/src/routes/viagens.js`

Todas as rotas protegidas por `auth` + `adminAuth` (ambos já existem).

```
GET   /viagens              → listar
GET   /viagens/:id          → buscarPorId
POST  /viagens              → criar
PUT   /viagens/:id          → editar
PATCH /viagens/:id/status   → alterarStatus
```

### Alterar — `backend/src/app.js`

Registrar: `app.use('/viagens', viagensRoutes)`

---

## 3. Endpoints

### GET /viagens

**Headers:** `Authorization: Bearer <token>`

Retorna todas as viagens com JOIN em `onibus` para expor identificador e placa.

**Response 200:**
```json
{
  "viagens": [
    {
      "id": 1,
      "onibus_id": 2,
      "onibus_identificador": "ONI-001",
      "onibus_placa": "ABC-1234",
      "origem": "São Paulo",
      "destino": "Rio de Janeiro",
      "data": "2026-07-10",
      "horario": "08:00:00",
      "preco": "150.00",
      "status": "ATIVA",
      "criado_em": "2026-06-15T00:00:00.000Z"
    }
  ]
}
```

---

### GET /viagens/:id

**Headers:** `Authorization: Bearer <token>`

**Response 200:** objeto da viagem (mesmo formato do item acima)

**Response 404:** `{ "erro": "Viagem não encontrada" }`

---

### POST /viagens

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "onibus_id": 2,
  "origem": "São Paulo",
  "destino": "Rio de Janeiro",
  "data": "2026-07-10",
  "horario": "08:00",
  "preco": 150.00
}
```

**Validações:**
- `onibus_id`, `origem`, `destino`, `data`, `horario`, `preco` — todos obrigatórios
- `onibus_id` deve referenciar um ônibus com `ativo = true`
- `preco` deve ser número positivo
- `status` não enviado pelo cliente — sempre inserido como `'ATIVA'`

**Response 201:** `{ "mensagem": "Viagem cadastrada com sucesso", "viagem": { ...objeto } }`

**Response 400:** `{ "erro": "Todos os campos são obrigatórios" }`

**Response 400:** `{ "erro": "Ônibus não encontrado ou inativo" }`

---

### PUT /viagens/:id

**Headers:** `Authorization: Bearer <token>`

**Body:** mesmos campos do POST

**Validações:** mesmas do POST

**Response 200:** `{ "mensagem": "Viagem atualizada com sucesso", "viagem": { ...objeto } }`

**Response 404:** `{ "erro": "Viagem não encontrada" }`

**Response 400:** `{ "erro": "Ônibus não encontrado ou inativo" }`

---

### PATCH /viagens/:id/status

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{ "status": "PAUSADA" }
```

**Validações:**
- `status` obrigatório
- Deve ser um dos 5 valores: ATIVA, PAUSADA, FINALIZADA, SUSPENSA, CANCELADA

**Response 200:** `{ "mensagem": "Status atualizado com sucesso", "viagem": { ...objeto } }`

**Response 400:** `{ "erro": "Status inválido" }`

**Response 404:** `{ "erro": "Viagem não encontrada" }`

---

## 4. Frontend

### Novo serviço — `frontend/src/services/viagensService.js`

| Função | Chamada |
|---|---|
| `listarViagens()` | GET /viagens |
| `buscarViagem(id)` | GET /viagens/:id |
| `criarViagem(dados)` | POST /viagens |
| `editarViagem(id, dados)` | PUT /viagens/:id |
| `alterarStatus(id, status)` | PATCH /viagens/:id/status |

Todas as funções leem o token de `localStorage.getItem('token')` e enviam no header `Authorization`.

### Nova página — `frontend/src/pages/admin/ViagensLista.jsx`

- Tabela com: origem, destino, data, horario, preco, ônibus (identificador), status
- Botão "Nova Viagem" → `/admin/viagens/nova`
- Botão "Editar" por linha → `/admin/viagens/:id/editar`
- Select de status por linha → chama `alterarStatus(id, novoStatus)` ao mudar
- Apenas ADMIN acessa — perfil USER redireciona para `/`

### Nova página — `frontend/src/pages/admin/ViagensForm.jsx`

- Usada para criação e edição (detecta pela presença de `:id` na URL)
- Campos: origem, destino, data, horario, preco, onibus_id (select populado com ônibus ativos via GET /onibus?ativo=true)
- Exibe erro em caso de falha
- Ao salvar com sucesso, redireciona para `/admin/viagens`

### Alterar — `frontend/src/App.jsx`

Adicionar rotas:

```
/admin/viagens              → ViagensLista
/admin/viagens/nova         → ViagensForm
/admin/viagens/:id/editar   → ViagensForm
```

---

## 5. Arquivos Alterados / Criados

| Arquivo | Ação |
|---|---|
| `backend/src/controllers/viagensController.js` | Criar |
| `backend/src/routes/viagens.js` | Criar |
| `backend/src/app.js` | Alterar |
| `frontend/src/services/viagensService.js` | Criar |
| `frontend/src/pages/admin/ViagensLista.jsx` | Criar |
| `frontend/src/pages/admin/ViagensForm.jsx` | Criar |
| `frontend/src/App.jsx` | Alterar |

---

## 6. Segurança

- Todas as rotas `/viagens` exigem token JWT válido (`auth`) + perfil ADMIN (`adminAuth`)
- `onibus_id` validado no banco antes de inserir — ônibus inativo rejeitado com 400
- `status` validado no controller antes de persistir
- `preco` validado como número positivo
- Token lido do `localStorage` no frontend — nunca hardcoded
