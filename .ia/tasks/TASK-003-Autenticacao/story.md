# Story — TASK-003 Autenticação

## Contexto

Esta task implementa o sistema de identidade do LeoTur: cadastro, login e middleware de autenticação. É a base para todas as rotas protegidas das tasks seguintes. Impacta backend e frontend.

---

## User Stories

### US-01 — Cadastro de usuário

**Como** visitante,
**quero** criar uma conta informando meus dados,
**para que** eu possa acessar as funcionalidades do sistema.

**Critérios de aceitação:**

- [ ] Formulário de cadastro disponível em `/cadastro`
- [ ] Campos obrigatórios: nome, e-mail, CPF, data de nascimento, senha
- [ ] Perfil padrão ao cadastrar: `USER`
- [ ] Senha armazenada com hash bcrypt — nunca em texto puro
- [ ] E-mail duplicado retorna erro com mensagem clara
- [ ] CPF duplicado retorna erro com mensagem clara
- [ ] Cadastro bem-sucedido redireciona para `/login`

---

### US-02 — Login de usuário

**Como** usuário cadastrado,
**quero** fazer login com e-mail e senha,
**para que** eu possa acessar as áreas autenticadas do sistema.

**Critérios de aceitação:**

- [ ] Formulário de login disponível em `/login`
- [ ] Campos obrigatórios: e-mail e senha
- [ ] Login bem-sucedido retorna token JWT
- [ ] Token JWT armazenado no frontend (localStorage)
- [ ] Login com e-mail não cadastrado retorna erro
- [ ] Login com senha incorreta retorna erro
- [ ] Mensagens de erro não revelam qual campo está errado (segurança)
- [ ] Login bem-sucedido registrado na tabela `logs_login`

---

### US-03 — Middleware de autenticação

**Como** sistema,
**quero** um middleware que valide o token JWT nas requisições,
**para que** as rotas protegidas das tasks seguintes possam ser asseguradas.

**Critérios de aceitação:**

- [ ] Middleware lê o token do header `Authorization: Bearer <token>`
- [ ] Token inválido ou ausente retorna `401 Unauthorized`
- [ ] Token válido injeta os dados do usuário na requisição (`req.usuario`)
- [ ] Middleware exportado e reutilizável por qualquer rota futura

---

### US-04 — Registro de login

**Como** sistema,
**quero** registrar cada login bem-sucedido na tabela `logs_login`,
**para que** seja possível auditar acessos futuramente.

**Critérios de aceitação:**

- [ ] A cada login bem-sucedido, um registro é inserido em `logs_login`
- [ ] O registro contém: `usuario_id` e `criado_em`
- [ ] Falhas de login não geram registro em `logs_login`

---

## Regras de negócio

- Perfil padrão no cadastro: `USER` (ADMIN não pode ser criado via cadastro público)
- Senha nunca armazenada em texto puro
- Mensagens de erro de login não devem indicar se o e-mail existe ou não
- Token JWT deve conter: `id`, `email` e `perfil` do usuário

---

## Definição de concluído

A task estará concluída quando:

1. Usuário consegue se cadastrar via `/cadastro`
2. Usuário consegue fazer login via `/login` e receber um JWT
3. Login com credenciais inválidas retorna erro sem revelar qual campo está errado
4. Middleware de autenticação está implementado e disponível para uso
5. Login bem-sucedido gera registro em `logs_login`
