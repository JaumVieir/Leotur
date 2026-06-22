# Spec — TASK-009-modeloassento

## 1. Banco de Dados

### Nova migration — `database/migrations/002_viagem_assentos.sql`

```sql
CREATE TABLE IF NOT EXISTS viagem_assentos (
  id SERIAL PRIMARY KEY,
  viagem_id INTEGER NOT NULL REFERENCES viagens(id),
  numero INTEGER NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'LIVRE'
    CHECK (status IN ('LIVRE','OCUPADO','BLOQUEADO','RESERVADO')),
  criado_em TIMESTAMP DEFAULT NOW(),
  UNIQUE (viagem_id, numero)
);
```

### Schema da tabela `viagem_assentos`

| Campo | Tipo | Restrição |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| viagem_id | INTEGER | NOT NULL REFERENCES viagens(id) |
| numero | INTEGER | NOT NULL |
| status | VARCHAR(20) | NOT NULL DEFAULT 'LIVRE' CHECK (IN lista) |
| criado_em | TIMESTAMP | DEFAULT NOW() |
| — | — | UNIQUE (viagem_id, numero) |

---

## 2. Backend

### Alterar — `backend/src/controllers/viagensController.js`

**Função `criar`:** após inserir a viagem, buscar `total_assentos` do ônibus e inserir os registros em `viagem_assentos` dentro da mesma transação (`BEGIN` / `COMMIT` / `ROLLBACK`).

**Função `editar`:** não regenera assentos — apenas atualiza dados da viagem. Troca de ônibus com `total_assentos` diferente não afeta assentos já criados (a ser tratado em task futura se necessário).

### Novo controller — `backend/src/controllers/assentosController.js`

Funções exportadas:

| Função | Método | Rota |
|---|---|---|
| `listar` | GET | `/viagens/:id/assentos` |
| `bloquear` | PATCH | `/viagens/:id/assentos/:numero/bloquear` |
| `desbloquear` | PATCH | `/viagens/:id/assentos/:numero/desbloquear` |

### Alterar — `backend/src/routes/viagens.js`

Adicionar rotas de assentos:

```
GET   /viagens/:id/assentos                        → listar (público ou auth — definido abaixo)
PATCH /viagens/:id/assentos/:numero/bloquear       → bloquear (auth + adminAuth)
PATCH /viagens/:id/assentos/:numero/desbloquear    → desbloquear (auth + adminAuth)
```

**Autenticação:**
- `GET /viagens/:id/assentos` — sem auth (consumido pela interface pública de seleção de assentos)
- `PATCH .../bloquear` e `.../desbloquear` — `auth` + `adminAuth`

---

## 3. Endpoints

### GET /viagens/:id/assentos

**Autenticação:** nenhuma

**Response 200:**
```json
{
  "viagem_id": 1,
  "assentos": [
    { "numero": 1, "status": "LIVRE" },
    { "numero": 2, "status": "BLOQUEADO" },
    { "numero": 3, "status": "OCUPADO" }
  ]
}
```

**Response 404:** `{ "erro": "Viagem não encontrada" }`

---

### PATCH /viagens/:id/assentos/:numero/bloquear

**Headers:** `Authorization: Bearer <token>` (ADMIN)

**Regra:** apenas assentos com status `LIVRE` podem ser bloqueados.

**Response 200:** `{ "mensagem": "Assento bloqueado com sucesso" }`

**Response 400:** `{ "erro": "Assento não pode ser bloqueado" }` (status ≠ LIVRE)

**Response 404:** `{ "erro": "Assento não encontrado" }`

---

### PATCH /viagens/:id/assentos/:numero/desbloquear

**Headers:** `Authorization: Bearer <token>` (ADMIN)

**Regra:** apenas assentos com status `BLOQUEADO` podem ser desbloqueados.

**Response 200:** `{ "mensagem": "Assento desbloqueado com sucesso" }`

**Response 400:** `{ "erro": "Assento não pode ser desbloqueado" }` (status ≠ BLOQUEADO)

**Response 404:** `{ "erro": "Assento não encontrado" }`

---

## 4. Lógica de geração de assentos (transação)

Dentro de `viagensController.criar`:

```
BEGIN
  INSERT INTO viagens (...) RETURNING id, onibus_id
  SELECT total_assentos FROM onibus WHERE id = onibus_id
  INSERT INTO viagem_assentos (viagem_id, numero, status)
    VALUES (id, 1, 'LIVRE'), (id, 2, 'LIVRE'), ..., (id, total_assentos, 'LIVRE')
COMMIT
```

Em caso de erro em qualquer etapa: `ROLLBACK` — viagem não é criada.

---

## 5. Frontend

Não aplicável nesta task. A interface de seleção de assentos é TASK-010.

---

## 6. Arquivos Alterados / Criados

| Arquivo | Ação |
|---|---|
| `database/migrations/002_viagem_assentos.sql` | Criar |
| `backend/src/controllers/viagensController.js` | Alterar (transação na função `criar`) |
| `backend/src/controllers/assentosController.js` | Criar |
| `backend/src/routes/viagens.js` | Alterar (3 novas rotas) |

---

## 7. Segurança

- `GET /viagens/:id/assentos` público — intencional (consumido pela seleção de assentos)
- Bloquear/desbloquear exige `auth` + `adminAuth`
- Status validado no controller antes de atualizar
- `viagem_id` e `numero` via query parametrizada — sem SQL injection
- Constraint `UNIQUE (viagem_id, numero)` evita duplicação no banco
