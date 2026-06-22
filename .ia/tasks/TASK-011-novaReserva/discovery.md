# Discovery — TASK-011-novaReserva

## Objetivo

Implementar o fluxo completo de reserva para usuários autenticados, abrangendo:

1. **Nova Reserva** — usuário seleciona assentos na página de detalhes da viagem e confirma a reserva
2. **Minhas Reservas** — usuário lista e visualiza suas reservas com status e detalhes da viagem

---

## Módulos Impactados

### Backend

| Módulo | Situação | O que muda |
|---|---|---|
| `backend/src/routes/reservas.js` | Novo | Rotas de reserva do usuário |
| `backend/src/controllers/reservasController.js` | Novo | Lógica de criação e listagem |
| `backend/src/app.js` | Alterar | Registrar prefixo `/reservas` |
| `backend/src/middleware/auth.js` | Reuso | Já disponível — fornece `req.usuario.id` e `req.usuario.perfil` |

### Frontend

| Módulo | Situação | O que muda |
|---|---|---|
| `frontend/src/pages/DetalhesViagem.jsx` | Alterar | Adicionar botão "Confirmar Reserva" + gate de autenticação no botão "Reservar" |
| `frontend/src/pages/MinhasReservas.jsx` | Novo | Listagem de reservas do usuário autenticado |
| `frontend/src/services/reservasService.js` | Novo | Chamadas autenticadas à API de reservas |
| `frontend/src/App.jsx` | Alterar | Registrar rota `/minhas-reservas` |

### Database

| Tabela | Situação | O que muda |
|---|---|---|
| `reservas` | Nova | Armazena cabeçalho da reserva (FK usuario, FK viagem) |
| `reserva_assentos` | Nova | Assentos vinculados à reserva |
| `viagem_assentos` | Alterar (dados) | Status `LIVRE` → `RESERVADO` ao confirmar reserva (schema já suporta — `RESERVADO` já é valor válido) |

---

## Tabelas Impactadas

### Nova: `reservas`

```
id                SERIAL PRIMARY KEY
usuario_id        INTEGER NOT NULL REFERENCES usuarios(id)
viagem_id         INTEGER NOT NULL REFERENCES viagens(id)
status            VARCHAR(20) NOT NULL DEFAULT 'PENDENTE'
                  CHECK (status IN ('PENDENTE', 'PAGA', 'CANCELADA', 'ESTORNADA'))
total_passageiros INTEGER NOT NULL
valor_total       NUMERIC(10,2) NOT NULL
criado_em         TIMESTAMP DEFAULT NOW()
```

### Nova: `reserva_assentos`

```
id          SERIAL PRIMARY KEY
reserva_id  INTEGER NOT NULL REFERENCES reservas(id)
numero      INTEGER NOT NULL
```

### Existente: `viagem_assentos`

- Sem alteração de schema — `RESERVADO` já é status válido na constraint
- Status muda de `LIVRE` → `RESERVADO` ao criar a reserva (dentro da mesma transação)
- Status volta para `LIVRE` ao cancelar reserva (task futura)

---

## Integrações Impactadas

| Integração | Impacto |
|---|---|
| `auth.js` (JWT) | Todas as rotas de reserva exigem token válido; fornece `req.usuario.id` |
| `GET /viagens/:id/assentos` | Reutilizado pelo frontend — retornará assentos com status `RESERVADO` após confirmação |
| Asaas (pagamento) | **Fora do escopo** — task futura |

---

## Dependências

| Dependência | Status |
|---|---|
| TASK-009 — tabela `viagem_assentos` e `GET /viagens/:id/assentos` | Entregue |
| TASK-010 — componente `SeletorAssentos` integrado em `DetalhesViagem.jsx` com `assentosSelecionados` | Entregue |
| `auth.js` middleware + `req.usuario.id` e `req.usuario.perfil` | Disponível |

---

## Observações do Código Atual

- `DetalhesViagem.jsx` já mantém `assentosSelecionados` em estado local e exibe o resumo (`detalhe-resumo-card`) — ponto de inserção natural para o botão "Confirmar Reserva"
- `DetalhesViagem.jsx` não verifica autenticação antes de exibir o seletor de assentos — o botão "Reservar" deve redirecionar para login se não autenticado
- `App.jsx` não possui rota `/minhas-reservas` — precisa ser adicionada
- `viagem_assentos` já aceita status `RESERVADO` (constraint existente em `002_viagem_assentos.sql`)
- `assentosController.js` cobre bloqueio/desbloqueio admin — criação de reserva é um fluxo separado no novo controller

---

## Riscos

| Risco | Descrição |
|---|---|
| **Dupla reserva (race condition)** | Dois usuários podem tentar reservar o mesmo assento simultaneamente. Usar `SELECT ... FOR UPDATE` em `viagem_assentos` dentro da transação para garantir exclusividade |
| **Atomicidade** | INSERT em `reservas` + INSERT em `reserva_assentos` + UPDATE em `viagem_assentos` devem ocorrer em uma única transação — rollback automático se qualquer etapa falhar |
| **Autenticação** | Usuário não autenticado não pode criar reserva; usuário só pode listar suas próprias reservas (`WHERE usuario_id = req.usuario.id`) |
| **Viagem inativa** | Backend deve rejeitar reservas em viagens com status diferente de `ATIVA` |
| **Assentos já reservados** | Backend deve validar que todos os assentos enviados estão com status `LIVRE` antes de prosseguir |

---

## Fora do Escopo

- Pagamento (PIX / Cartão / Asaas) — task futura
- Cancelamento de reserva — task futura
- Dados individuais de passageiros — task futura
- Gestão administrativa de reservas — task futura
- Estorno — task futura
