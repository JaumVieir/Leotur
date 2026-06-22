# Architecture

## Stack

### Frontend
- React 18
- Vite
- React Router v6
- CSS simples + Bootstrap (classes utilitárias)

### Backend
- Node.js
- Express.js
- JWT (`jsonwebtoken`)
- bcrypt
- dotenv
- cors
- pg (PostgreSQL client)
- multer (upload de arquivos multipart/form-data)

### Banco de Dados
- PostgreSQL

### Integrações Externas
- **Asaas** — gateway de pagamento (PIX e cartão de crédito) — *não implementado ainda*
  - Cobrança PIX
  - Cartão de crédito
  - Webhooks de confirmação de pagamento

---

## Variáveis de Ambiente (Backend)

| Variável | Descrição |
|---|---|
| `DB_HOST` | Host do PostgreSQL |
| `DB_PORT` | Porta do PostgreSQL |
| `DB_USER` | Usuário do banco |
| `DB_PASSWORD` | Senha do banco |
| `DB_NAME` | Nome do banco |
| `JWT_SECRET` | Chave para assinar tokens JWT |
| `PORT` | Porta do servidor Express |

---

## Fluxo de Autenticação

```
Cliente → POST /auth/login → { token, usuario }
Cliente armazena token em localStorage
Requisições protegidas → Authorization: Bearer <token>
Backend: auth.js → jwt.verify → req.usuario = { id, perfil }
Rotas admin: adminAuth.js → req.usuario.perfil === 'ADMIN'
```

---

## Fluxo de Reserva

```
1. Usuário seleciona assentos em DetalhesViagem (estado local)
2. Clica em "Confirmar Reserva"
3. Frontend: POST /reservas { viagem_id, assentos[] } com JWT
4. Backend:
   BEGIN
   SELECT viagem FOR UPDATE → verifica ATIVA
   SELECT viagem_assentos FOR UPDATE → verifica todos LIVRE
   INSERT reservas → status PENDENTE, valor = preco × qtd
   INSERT reserva_assentos (bulk)
   UPDATE viagem_assentos → status RESERVADO
   COMMIT
5. Frontend: navigate('/minhas-reservas')
```

---

## Rotas Implementadas

### Públicas (sem autenticação)
- `GET /publico/sugestoes` — origens e destinos de viagens ATIVAS
- `GET /publico/viagens` — listagem com filtros (origem, destino, data); retorna campo `imagem`
- `GET /publico/viagens/:id` — detalhes de uma viagem; retorna campo `imagem`
- `GET /viagens/:id/assentos` — assentos com status por viagem
- `GET /uploads/:filename` — servir imagens de capa (express.static)

### Autenticadas (USER ou ADMIN)
- `POST /auth/login`
- `POST /auth/cadastro`
- `POST /reservas` — criar reserva (USER)
- `GET /reservas/minhas` — listar reservas do usuário (USER)

### Administrativas (ADMIN)
- `GET|POST /onibus`
- `GET|PUT /onibus/:id`
- `PATCH /onibus/:id/status`
- `GET|POST /viagens`
- `GET|PUT /viagens/:id`
- `PATCH /viagens/:id/status`
- `PATCH /viagens/:id/assentos/:numero/bloquear`
- `PATCH /viagens/:id/assentos/:numero/desbloquear`

---

## Convenções

- Erros: `{ erro: 'mensagem descritiva' }`
- Criações: HTTP 201; leituras: HTTP 200
- Queries parametrizadas (`$1, $2...`) em todas as operações
- Transações (`BEGIN/COMMIT/ROLLBACK`) para operações multi-tabela
- Token JWT no header `Authorization: Bearer <token>`
