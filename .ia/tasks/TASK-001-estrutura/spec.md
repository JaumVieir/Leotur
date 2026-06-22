# Spec — TASK-001 Estrutura inicial do projeto

## Arquitetura da funcionalidade

Esta task cria três módulos independentes na raiz do repositório: `frontend/`, `backend/` e `database/`. Não há comunicação entre eles nesta task. Cada módulo terá seu próprio `package.json` e ciclo de vida.

```
/                        ← raiz do repositório
├── frontend/
├── backend/
├── database/
└── README.md
```

---

## Tabelas

Nenhuma. Schema de banco de dados não é criado nesta task.

---

## Endpoints

| Método | Rota | Descrição | Auth |
|---|---|---|---|
| GET | /health | Verifica se o servidor está no ar | Não |

Resposta esperada:
```
200 OK
{ "status": "ok" }
```

---

## Integrações externas

Nenhuma nesta task.

---

## Arquivos a criar

### Raiz

| Arquivo | Ação |
|---|---|
| `README.md` | Criar |

---

### `frontend/`

| Arquivo | Ação |
|---|---|
| `package.json` | Criar |
| `vite.config.js` | Criar |
| `index.html` | Criar |
| `.gitignore` | Criar |
| `src/main.jsx` | Criar |
| `src/App.jsx` | Criar |
| `src/index.css` | Criar |

---

### `backend/`

| Arquivo | Ação |
|---|---|
| `package.json` | Criar |
| `.env.example` | Criar |
| `.gitignore` | Criar |
| `src/index.js` | Criar |
| `src/app.js` | Criar |
| `src/routes/health.js` | Criar |

---

### `database/`

| Arquivo | Ação |
|---|---|
| `init.sql` | Criar (arquivo vazio com comentário inicial) |

---

## Dependências

### frontend/package.json

| Pacote | Versão | Tipo |
|---|---|---|
| react | ^18.2.0 | production |
| react-dom | ^18.2.0 | production |
| react-router-dom | ^6.22.0 | production |
| bootstrap | ^5.3.0 | production |
| @vitejs/plugin-react | ^4.2.0 | dev |
| vite | ^5.1.0 | dev |

Scripts:
- `dev`: `vite`
- `build`: `vite build`
- `preview`: `vite preview`

---

### backend/package.json

| Pacote | Versão | Tipo |
|---|---|---|
| express | ^4.18.2 | production |
| pg | ^8.11.3 | production |
| jsonwebtoken | ^9.0.2 | production |
| bcrypt | ^5.1.1 | production |
| dotenv | ^16.4.1 | production |
| cors | ^2.8.5 | production |
| nodemon | ^3.1.0 | dev |

Scripts:
- `dev`: `nodemon src/index.js`
- `start`: `node src/index.js`

---

## Variáveis de ambiente — `backend/.env.example`

| Variável | Valor de exemplo | Descrição |
|---|---|---|
| PORT | 3001 | Porta do servidor Express |
| DB_HOST | localhost | Host do PostgreSQL |
| DB_PORT | 5432 | Porta do PostgreSQL |
| DB_USER | postgres | Usuário do banco |
| DB_PASSWORD | | Senha do banco (vazio no exemplo) |
| DB_NAME | leotur | Nome do banco de dados |
| JWT_SECRET | | Chave secreta para JWT (vazio no exemplo) |

---

## Impacto no frontend

- Criar estrutura mínima React + Vite
- `App.jsx` retorna apenas um `<h1>LeoTur</h1>` como placeholder
- Sem rotas, sem componentes, sem chamadas à API
- Bootstrap importado em `src/main.jsx`

---

## Impacto no backend

- Criar entrada `src/index.js` que lê `PORT` do `.env` e sobe o servidor
- Criar `src/app.js` que instancia o Express, aplica `cors` e `express.json()`, e registra a rota de health
- Criar `src/routes/health.js` com `GET /health`
- Sem conexão com banco nesta task
- Sem middlewares de autenticação nesta task

---

## Validações

Nenhuma. Não há entrada de dados do usuário nesta task.

---

## Restrições da implementação

- Não criar rotas além de `GET /health`
- Não criar telas além do placeholder inicial
- Não conectar ao banco de dados
- Não implementar autenticação
- Não expor valores sensíveis no `.env.example`
