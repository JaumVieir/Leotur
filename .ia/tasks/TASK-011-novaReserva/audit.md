# Audit — TASK-011-novaReserva

## Segurança

✓ Nenhum dado sensível exposto (senha, token, chave)
✓ `POST /reservas` e `GET /reservas/minhas` protegidas por `auth` middleware (`jwt.verify` com `JWT_SECRET` do env)
✓ Sem rotas administrativas nesta task
✓ Sem webhooks
✓ Todas as queries parametrizadas com `$1, $2...` — sem risco de SQL injection
✓ Valor total calculado no backend (`preco × assentosNums.length`) — não aceita valor enviado pelo cliente

---

## Entradas do Usuário

✓ `viagem_id` validado como inteiro positivo antes de qualquer query
✓ `assentos` validado como array não vazio; cada item convertido com `parseInt` antes do uso
✓ `assentosNums` usado consistentemente nas queries (nunca a entrada raw após a conversão)

---

## Escopo

✓ Apenas os 8 arquivos definidos na spec foram criados/alterados
✓ Sem funcionalidades além do que a spec aprovada define

---

## Schema

✓ `003_reservas.sql` cria `reservas` e `reserva_assentos` exatamente como aprovado
✓ Nenhuma alteração de schema em tabelas existentes — apenas dados (`viagem_assentos.status` → `RESERVADO`)

---

## Contratos da API

✓ `POST /reservas` → 201 `{ id, status, total_passageiros, valor_total }` via `RETURNING` — correto
✓ `GET /reservas/minhas` → 200 `{ reservas: [...] }` com todos os campos consumidos pelo frontend
✓ 409 propagado com `err.status = res.status` no service — tratamento diferenciado no frontend funciona
✓ 400 "Viagem não está ativa" e 404 "Viagem não encontrada" retornados corretamente

---

## Regras de Negócio

✓ Autenticação obrigatória — middleware `auth` em ambas as rotas
✓ Viagem deve estar ATIVA — verificado dentro da transação antes do INSERT
✓ Assentos devem estar LIVRES — `SELECT FOR UPDATE` + verificação de status e contagem
✓ Exclusividade por viagem — lock garante que dois usuários simultâneos não reservam o mesmo assento
✓ Atomicidade — `BEGIN/COMMIT` cobre INSERT reservas + INSERT reserva_assentos + UPDATE viagem_assentos; `ROLLBACK` em qualquer falha
✓ Isolamento de dados — `WHERE r.usuario_id = $1` impede acesso a reservas alheias
✓ Status inicial `PENDENTE` hardcoded no INSERT e no DEFAULT do schema
✓ Valor total calculado no backend

---

## Itens Pendentes (registrados no Acceptance, não são falhas de auditoria)

Os dois itens de UX identificados no acceptance — retorno à viagem após login e mensagem de confirmação antes do redirect — não são violações de segurança, escopo ou contrato. Ficam registrados para decisão no checkpoint humano.
