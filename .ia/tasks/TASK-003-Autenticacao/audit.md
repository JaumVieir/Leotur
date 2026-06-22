# Audit — TASK-003 Autenticação

## Segurança

✓ `senha` nunca exposta em respostas — `SELECT *` no login mas response envia apenas `{ id, nome, email, perfil }`
✓ bcrypt com 10 rounds
✓ `JWT_SECRET` lido de variável de ambiente — nunca hardcoded
✓ `.env` coberto pelo `.gitignore`
✓ Erro de login genérico — e-mail não encontrado e senha incorreta retornam a mesma mensagem `"Credenciais inválidas"`
✓ ADMIN não criável via cadastro público — `perfil = 'USER'` hardcoded no INSERT
✓ SQL Injection prevenido — todas as queries usam parâmetros posicionais (`$1`, `$2`...)
✓ `logs_login` inserido somente após `bcrypt.compare` bem-sucedido — falhas não geram registro
✓ Middleware exporta função pura sem estado — seguro para uso em múltiplas rotas

⚠ `API_URL = 'http://localhost:3001'` hardcoded em `services/auth.js` — deve ser substituído por variável de ambiente (`import.meta.env.VITE_API_URL`) antes do deploy em produção.

---

## Escopo

✓ Backend: exatamente 4 arquivos criados/alterados conforme spec (`authController.js`, `middleware/auth.js`, `routes/auth.js`, `app.js`)
✓ Frontend: exatamente 4 arquivos criados/alterados conforme spec (`Login.jsx`, `Cadastro.jsx`, `services/auth.js`, `App.jsx`)
✓ Tabela `logs_login` adicionada — única tabela nova desta task
✓ Tabelas existentes não alteradas
✓ Nenhuma rota além de `POST /auth/cadastro` e `POST /auth/login`
✓ Nenhuma funcionalidade fora da spec (sem recuperação de senha, sem permissões avançadas)

---

## Contratos da API

✓ `POST /auth/cadastro` → 201 / 400 / 409 conforme spec
✓ `POST /auth/login` → 200 / 400 / 401 conforme spec
✓ Token JWT com payload `{ id, email, perfil }` e expiração 7 dias
✓ Middleware retorna 401 para token ausente ou inválido

---

## Regras de negócio

✓ Perfil padrão `USER` no cadastro
✓ Token armazenado em `localStorage` no frontend
✓ Redirect após cadastro → `/login`
✓ Redirect após login → `/viagens` (rota ainda não existe — será criada em task futura, comportamento esperado)

---

## Observação para tasks futuras

`API_URL` hardcoded em `frontend/src/services/auth.js` deve ser migrado para variável de ambiente Vite (`VITE_API_URL`) antes do deploy. Não é bloqueante para desenvolvimento local.
