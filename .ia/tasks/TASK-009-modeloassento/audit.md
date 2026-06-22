# Audit — TASK-009-modeloassento

## Resumo Executivo

Entrega aprovada sem bloqueadores. Três observações de baixa severidade documentadas — nenhuma afeta segurança ou corretude funcional.

---

## Segurança

✓ `GET /viagens/:id/assentos` sem middleware de auth — intencional, documentado na spec  
✓ `PATCH .../bloquear` e `.../desbloquear` protegidos por `auth + adminAuth` — USER recebe 403  
✓ Todas as queries de leitura e atualização em `assentosController` usam `$1`, `$2` parametrizados  
✓ Validação de status no controller antes de qualquer UPDATE — transição inválida retorna 400  
✓ Nenhum dado sensível exposto nos responses  

**Observação sobre o INSERT em lote em `viagensController.criar`:**  
Os valores `viagem.id` e `i + 1` são interpolados diretamente na string SQL (`VALUES (${viagem.id}, ${i + 1}, 'LIVRE')`). Não há risco de SQL injection porque:
- `viagem.id` é um `SERIAL` retornado pelo PostgreSQL via `RETURNING *` — não vem do usuário
- `i + 1` é um contador inteiro gerado pelo servidor

Sem impacto de segurança. Desvio do padrão de queries parametrizadas documentado como observação.

---

## Escopo

✓ Apenas os 4 arquivos aprovados pela spec foram tocados: `002_viagem_assentos.sql`, `viagensController.js`, `assentosController.js`, `routes/viagens.js`  
✓ Nenhum arquivo frontend criado ou alterado — `frontend: nao_aplicavel` conforme spec  
✓ Nenhum outro controller ou rota existente modificado  

---

## Migration

✓ `CREATE TABLE IF NOT EXISTS viagem_assentos` — guard idempotente ✓  
✓ Campos, tipos e constraints idênticos à spec: `SERIAL PK`, `FK viagens(id)`, `NOT NULL`, `DEFAULT 'LIVRE'`, `CHECK (IN ...)`, `UNIQUE(viagem_id, numero)` ✓  
✓ Valores válidos do CHECK: `LIVRE`, `OCUPADO`, `BLOQUEADO`, `RESERVADO` ✓  

---

## Aderência à Spec e Regras de Negócio

✓ **US-01** — Transação atômica: `pool.connect()` + `BEGIN/COMMIT/ROLLBACK`; `ROLLBACK` em qualquer falha; `client.release()` no `finally`  
✓ **US-01** — `total_assentos` buscado do ônibus dentro da própria transação  
✓ **US-01** — Numeração de 1 a `total_assentos` (`Array.from({ length }, (_, i) => i + 1)`)  
✓ **US-01** — Todos os assentos criados com status `'LIVRE'` (hardcoded)  
✓ **US-02** — `listar` verifica viagem (404), retorna `{ viagem_id, assentos }` com `ORDER BY numero ASC`  
✓ **US-03** — `bloquear` valida `status === 'LIVRE'` → 400 se não; 404 se assento não existe  
✓ **US-04** — `desbloquear` valida `status === 'BLOQUEADO'` → 400 se não; 404 se assento não existe  
✓ `editar` não regenera assentos — conforme decisão explícita da spec  
✓ Validação extra bônus em `criar`: verifica `ativo = true` do ônibus antes de prosseguir  

---

## Observações (Baixa Severidade — Não Bloqueiam)

**OBS-01 — INSERT em lote por interpolação (não parametrizado)**  
`viagensController.criar` monta a string `VALUES (id,1,'LIVRE'),(id,2,'LIVRE'),...` por interpolação em vez de queries parametrizadas. Sem risco de injeção (valores são DB-generated), mas desvia da convenção do projeto. Alternativa: `unnest()` com arrays PostgreSQL ou biblioteca `pg-format`. Pode ser endereçado em refactor transversal.

**OBS-02 — `:id` e `:numero` não-numéricos causam HTTP 500**  
Params string passados diretamente ao PostgreSQL; valor não-numérico gera erro de parse → 500. Padrão recorrente desde TASK-005. Sem impacto de segurança.

**OBS-03 — FK `REFERENCES viagens(id)` sem `ON DELETE CASCADE`**  
Deleção física de uma viagem causaria violação de FK nos assentos. O sistema usa exclusivamente soft delete (mudança de status), então não é um problema na prática. Documentado para caso a política de deleção mude.

---

## Veredicto

**APROVADO** — Implementação segura, dentro do escopo, aderente à spec e às regras de negócio. Transação atômica implementada corretamente; autenticação aplicada por rota conforme especificado.
