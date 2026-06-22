# Acceptance — TASK-009-modeloassento

## US-01 — Geração automática de assentos ao criar viagem

✓ `viagensController.criar` usa `pool.connect()` + `BEGIN/COMMIT/ROLLBACK`
✓ Busca `total_assentos` do ônibus dentro da transação
✓ Gera registros numerados de 1 a `total_assentos` com status `'LIVRE'`
✓ INSERT em lote via `VALUES (id,1,'LIVRE'),(id,2,'LIVRE'),...` — eficiente
✓ Falha em qualquer etapa resulta em `ROLLBACK` — viagem não é criada
✓ `client.release()` garantido no `finally` — sem vazamento de conexão

---

## US-02 — Consultar assentos de uma viagem

✓ `GET /viagens/:id/assentos` sem middleware de auth (público)
✓ Verifica existência da viagem antes de buscar assentos → 404 se não encontrada
✓ Retorna `{ viagem_id, assentos: [{ numero, status }] }` conforme spec
✓ Assentos ordenados por `numero ASC`

---

## US-03 — Bloquear assento (admin)

✓ `PATCH /viagens/:id/assentos/:numero/bloquear` protegido por `auth + adminAuth`
✓ Verifica existência do assento → 404 se não encontrado
✓ Valida status atual: apenas `LIVRE` pode ser bloqueado → 400 caso contrário
✓ Atualiza para `BLOQUEADO` com query parametrizada

---

## US-04 — Desbloquear assento (admin)

✓ `PATCH /viagens/:id/assentos/:numero/desbloquear` protegido por `auth + adminAuth`
✓ Verifica existência do assento → 404 se não encontrado
✓ Valida status atual: apenas `BLOQUEADO` pode ser desbloqueado → 400 caso contrário
✓ Atualiza para `LIVRE` com query parametrizada

---

## Segurança

✓ `GET /viagens/:id/assentos` público — intencional e documentado
✓ Bloquear/desbloquear requerem `auth + adminAuth` — USER recebe 403
✓ Todas as queries parametrizadas ($1, $2...) — sem SQL injection
✓ Constraint `UNIQUE (viagem_id, numero)` no banco evita duplicação

---

## Aderência à Spec

✓ Migration `002_viagem_assentos.sql` criada e aplicada no Railway
✓ Tabela `viagem_assentos` com campos, tipos e constraints conforme spec
✓ 3 novos endpoints implementados conforme spec
✓ Middleware aplicado por rota — `GET assentos` público, PATCHs protegidos
✓ `viagensController.criar` atualizado com transação atômica
✓ Função `editar` não regenera assentos — conforme decisão da spec
✓ Nenhum arquivo fora do escopo alterado
