# Audit — TASK-002 Banco Inicial

## Segurança

✓ Credenciais do banco usam variáveis de ambiente — nenhum valor hardcoded em código
✓ `backend/.env` está no `.gitignore` — não será versionado
✓ Rotas protegidas — não aplicável, nenhuma rota criada nesta task
✓ Rotas administrativas — não aplicável
✓ Validação de entrada do usuário — não aplicável, nenhuma entrada nesta task
✓ Webhooks — não aplicável
✓ `senha` armazenada como VARCHAR(255) — correto para hash bcrypt (~60 chars)

⚠ Pool de conexão sem `max` definido — usa default do `pg` (10 conexões). Aceitável agora, deve ser revisado antes do deploy em produção.

---

## Escopo

✓ Apenas 2 arquivos criados/alterados: `backend/src/db/index.js` e `database/init.sql`
✓ `backend/src/index.js` alterado apenas com `require('./db')` — nada além do necessário
✓ Nenhuma tabela além das 4 definidas na Spec
✓ Nenhum endpoint criado
✓ Frontend não alterado
✓ Nenhum seed ou procedure criado

---

## Contratos e regras de negócio

✓ Perfil de usuário restrito a `USER` e `ADMIN` via CHECK constraint
✓ Status de viagem restrito aos 5 valores aprovados via CHECK constraint
✓ UNIQUE composto em `assentos(onibus_id, identificador)` — impede dupla reserva de assento por ônibus
✓ FK `assentos.onibus_id → onibus.id` e `viagens.onibus_id → onibus.id` aplicadas no banco
✓ Nenhuma regra de negócio além das constraints definidas na Spec

---

## Observação para tasks futuras

O `max` do pool deve ser configurado via variável de ambiente antes do deploy (`DB_POOL_MAX`). Não é bloqueante para esta entrega.
