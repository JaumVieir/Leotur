# Acceptance — TASK-003 Autenticação

**Resultado:** APROVADO

---

## US-01 — Cadastro de usuário

✓ Formulário disponível em `/cadastro`
✓ 5 campos obrigatórios no form e validados no backend
✓ Perfil `USER` hardcoded no INSERT — ADMIN não criável via cadastro público
✓ Senha armazenada com `bcrypt.hash(senha, 10)`
✓ E-mail e CPF duplicados → 409 com mensagem clara via `err.code === '23505'`
✓ Cadastro bem-sucedido redireciona para `/login`

---

## US-02 — Login de usuário

✓ Formulário disponível em `/login`
✓ Campos email e senha com `required` e validação no backend
✓ Login bem-sucedido gera JWT `{ id, email, perfil }` com expiração de 7 dias
✓ Token armazenado em `localStorage`
✓ E-mail não cadastrado → 401 `"Credenciais inválidas"`
✓ Senha incorreta → 401 `"Credenciais inválidas"` (mensagem idêntica — não revela campo)
✓ Registro em `logs_login` inserido somente após comparação bcrypt bem-sucedida

---

## US-03 — Middleware de autenticação

✓ Lê header `Authorization: Bearer <token>`
✓ Token ausente ou inválido → 401 `"Token inválido ou ausente"`
✓ Token válido injeta `req.usuario = { id, email, perfil }`
✓ Exportado como `module.exports = auth` — reutilizável por qualquer rota futura

---

## US-04 — Registro de login

✓ INSERT em `logs_login` executado somente em login bem-sucedido
✓ Registro contém `usuario_id` e `criado_em` (DEFAULT NOW())
✓ Falhas de login não geram registro

---

## Segurança

✓ Senha nunca retornada nas respostas
✓ bcrypt 10 rounds
✓ `JWT_SECRET` lido de variável de ambiente
✓ Erro de login genérico — não revela se e-mail existe

---

## Aderência à Spec

✓ Todos os 8 arquivos especificados criados/alterados
✓ Tabela `logs_login` com estrutura correta (`id`, `usuario_id NOT NULL FK`, `criado_em DEFAULT NOW()`)
✓ Status HTTP e bodies de resposta conforme especificado
✓ Dependências `bcrypt`, `jsonwebtoken`, `pg`, `cors`, `dotenv` no `package.json`
