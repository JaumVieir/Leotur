# LeoTur

Sistema de agendamento de viagens.

## Requisitos

- Node.js 18+
- npm 9+
- PostgreSQL 15+

---

## Instalação

### Frontend

```bash
cd frontend
npm install
```

### Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edite `backend/.env` com suas credenciais locais.

---

## Execução

### Frontend

```bash
cd frontend
npm run dev
```

Acesse: http://localhost:5173

### Backend

```bash
cd backend
npm run dev
```

API disponível em: http://localhost:3001

---

## Variáveis de ambiente (backend)

| Variável | Descrição |
|---|---|
| PORT | Porta do servidor (padrão: 3001) |
| DB_HOST | Host do PostgreSQL |
| DB_PORT | Porta do PostgreSQL (padrão: 5432) |
| DB_USER | Usuário do banco |
| DB_PASSWORD | Senha do banco |
| DB_NAME | Nome do banco de dados |
| JWT_SECRET | Chave secreta para geração de tokens JWT |

---

## Estrutura do projeto

```
/
├── frontend/      # React + Vite
├── backend/       # Node.js + Express
├── database/      # Scripts SQL
└── README.md
```
