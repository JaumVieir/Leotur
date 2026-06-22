# Acceptance — TASK-001 Estrutura inicial do projeto

## US-01 — Frontend inicializável

✓ `frontend/` existe na raiz
✓ `package.json` com React 18, Vite 5, React Router, Bootstrap
✓ `vite.config.js` configurado com plugin-react e porta 5173
✓ `index.html` presente com entry point correto
✓ `src/main.jsx`, `src/App.jsx`, `src/index.css` presentes
⚠ `npm run dev` e renderização no navegador — requerem verificação manual após `npm install`

---

## US-02 — Backend inicializável

✓ `backend/` existe na raiz
✓ `package.json` com Express, pg, jwt, bcrypt, dotenv, cors, nodemon
✓ `src/index.js` lê PORT do `.env` e sobe o servidor
✓ `src/app.js` aplica cors, express.json() e registra rota health
⚠ `npm run dev` e resposta na porta — requerem verificação manual após `npm install`

---

## US-03 — Variáveis de ambiente documentadas

✓ `backend/.env.example` existe
✓ Contém as 7 variáveis obrigatórias: PORT, DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET
✓ Nenhum valor sensível exposto (DB_PASSWORD e JWT_SECRET vazios)

---

## US-04 — Banco de dados preparado

✓ `database/` existe na raiz
✓ `database/init.sql` presente com comentário inicial

---

## US-05 — README

✓ `README.md` existe na raiz
✓ Documenta instalação do frontend
✓ Documenta instalação do backend
✓ Documenta execução do frontend (`npm run dev`)
✓ Documenta execução do backend (`npm run dev`)
✓ Documenta todas as variáveis de ambiente

---

## Aderência à Spec

✓ `App.jsx` retorna apenas `<h1>LeoTur</h1>`
✓ Bootstrap importado em `src/main.jsx`
✓ Sem rotas no frontend
✓ `GET /health` implementado e retorna `{ "status": "ok" }`
✓ Sem conexão com banco de dados
✓ Sem autenticação
✓ Sem rotas além de `/health`
✓ Sem funcionalidades de negócio

---

## Observação

Os critérios marcados com ⚠ (execução real de `npm run dev` e renderização no browser) não são verificáveis estaticamente. Requerem `npm install` e execução manual antes da entrega final.
