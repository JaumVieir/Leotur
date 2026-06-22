# Spec — TASK-003 Autenticação

## Arquitetura da funcionalidade

Dois agentes independentes em paralelo:

- **Backend:** rotas, controller, middleware JWT e nova tabela `logs_login`
- **Frontend:** páginas `/login` e `/cadastro`, React Router, serviço de API

---

## Nova tabela

### `logs_login`

| Coluna | Tipo | Restrições |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| usuario_id | INTEGER | NOT NULL, FK → usuarios.id |
| criado_em | TIMESTAMP | DEFAULT NOW() |

Inserção: apenas em login bem-sucedido.

---

## Endpoints

### POST /auth/cadastro

**Body:**
```json
{ "nome": "", "email": "", "cpf": "", "nascimento": "", "senha": "" }
```

**Processo:**
1. Validar campos obrigatórios
2. Verificar duplicidade de email e CPF
3. Hash da senha com bcrypt (10 rounds)
4. INSERT em `usuarios` com `perfil = 'USER'`

**Respostas:**

| Status | Body |
|---|---|
| 201 | `{ "mensagem": "Usuário cadastrado com sucesso" }` |
| 400 | `{ "erro": "Todos os campos são obrigatórios" }` |
| 409 | `{ "erro": "E-mail ou CPF já cadastrado" }` |

---

### POST /auth/login

**Body:**
```json
{ "email": "", "senha": "" }
```

**Processo:**
1. Validar campos obrigatórios
2. SELECT em `usuarios` por email
3. Comparar senha com bcrypt
4. Gerar JWT com payload `{ id, email, perfil }` e expiração de 7 dias
5. INSERT em `logs_login` com `usuario_id`

**Respostas:**

| Status | Body |
|---|---|
| 200 | `{ "token": "...", "usuario": { "id", "nome", "email", "perfil" } }` |
| 400 | `{ "erro": "E-mail e senha são obrigatórios" }` |
| 401 | `{ "erro": "Credenciais inválidas" }` |

> Erro 401 usado tanto para e-mail não encontrado quanto para senha incorreta — não revelar qual campo está errado.

---

## Middleware de autenticação

**Arquivo:** `backend/src/middleware/auth.js`

**Comportamento:**
- Lê `Authorization: Bearer <token>` do header
- Verifica o token com `JWT_SECRET`
- Injeta `req.usuario = { id, email, perfil }` na requisição
- Token ausente ou inválido → `401 { "erro": "Token inválido ou ausente" }`

---

## Arquivos a criar / alterar

### Backend

| Arquivo | Ação |
|---|---|
| `backend/src/controllers/authController.js` | Criar |
| `backend/src/middleware/auth.js` | Criar |
| `backend/src/routes/auth.js` | Criar |
| `backend/src/app.js` | Alterar — registrar rota `/auth` |

### Database

| Arquivo | Ação |
|---|---|
| `database/init.sql` | Alterar — adicionar tabela `logs_login` |

### Frontend

| Arquivo | Ação |
|---|---|
| `frontend/src/pages/Login.jsx` | Criar |
| `frontend/src/pages/Cadastro.jsx` | Criar |
| `frontend/src/services/auth.js` | Criar |
| `frontend/src/App.jsx` | Alterar — configurar React Router com rotas |

---

## Estrutura de pastas resultante

```
backend/src/
├── controllers/
│   └── authController.js
├── db/
│   └── index.js
├── middleware/
│   └── auth.js
├── routes/
│   ├── auth.js
│   └── health.js
├── app.js
└── index.js

frontend/src/
├── pages/
│   ├── Login.jsx
│   └── Cadastro.jsx
├── services/
│   └── auth.js
├── App.jsx
├── index.css
└── main.jsx
```

---

## Impacto no backend

- `authController.js` — funções `cadastro` e `login`
- `auth.js` (middleware) — exporta função para uso em rotas protegidas futuras
- `routes/auth.js` — mapeia POST /auth/cadastro e POST /auth/login para o controller
- `app.js` — `app.use('/auth', authRoutes)`
- `database/init.sql` — append da tabela `logs_login`

---

## Impacto no frontend

- `App.jsx` — substituir placeholder por `BrowserRouter` + `Routes` com `/login` e `/cadastro`
- `Login.jsx` — formulário com campos email e senha, chama `POST /auth/login`, armazena token em `localStorage`, redireciona após sucesso
- `Cadastro.jsx` — formulário com campos nome, email, CPF, nascimento e senha, chama `POST /auth/cadastro`, redireciona para `/login` após sucesso
- `services/auth.js` — funções `login(email, senha)` e `cadastro(dados)` usando `fetch`

---

## Validações

**Backend (obrigatório — não confiar no frontend):**
- Cadastro: todos os 5 campos presentes e não vazios
- Login: email e senha presentes e não vazios
- Erros de duplicidade tratados via `catch` na constraint UNIQUE do banco

**Frontend (UX):**
- Campos obrigatórios marcados visualmente
- Exibir mensagem de erro retornada pela API

---

## Segurança

- Senha nunca retornada em nenhuma resposta
- bcrypt com 10 rounds
- JWT com expiração de 7 dias
- Mensagem de erro de login genérica (não revelar e-mail vs senha)
- `JWT_SECRET` lido de variável de ambiente — nunca hardcoded

---

## Restrições da implementação

- Perfil ADMIN não pode ser definido via cadastro público
- Não implementar recuperação de senha
- Não implementar redirecionamento por perfil
- Não criar rotas além de `/auth/cadastro` e `/auth/login`
- Não alterar tabelas existentes (`usuarios`, `onibus`, `assentos`, `viagens`)
