# Spec — TASK-011-novaReserva

## 1. Banco de Dados

### Nova migration — `database/migrations/003_reservas.sql`

```sql
CREATE TABLE IF NOT EXISTS reservas (
  id                SERIAL PRIMARY KEY,
  usuario_id        INTEGER        NOT NULL REFERENCES usuarios(id),
  viagem_id         INTEGER        NOT NULL REFERENCES viagens(id),
  status            VARCHAR(20)    NOT NULL DEFAULT 'PENDENTE'
                                   CHECK (status IN ('PENDENTE','PAGA','CANCELADA','ESTORNADA')),
  total_passageiros INTEGER        NOT NULL,
  valor_total       NUMERIC(10,2)  NOT NULL,
  criado_em         TIMESTAMP      DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reserva_assentos (
  id          SERIAL  PRIMARY KEY,
  reserva_id  INTEGER NOT NULL REFERENCES reservas(id),
  numero      INTEGER NOT NULL
);
```

**Sem alteração de schema em tabelas existentes.** O status `RESERVADO` em `viagem_assentos` já é válido pela constraint de `002_viagem_assentos.sql`.

---

## 2. Backend

### Novo arquivo — `backend/src/controllers/reservasController.js`

#### `criar` — `POST /reservas`

**Middleware:** `auth`

**Body:**

```json
{ "viagem_id": 1, "assentos": [3, 7] }
```

**Validações (antes da transação):**

| Campo | Regra |
|---|---|
| `viagem_id` | Obrigatório, inteiro positivo |
| `assentos` | Array não vazio de inteiros |

**Lógica (dentro de uma única transação):**

1. `BEGIN`
2. `SELECT id, status, preco FROM viagens WHERE id = $1 FOR UPDATE` — verificar que existe e `status = 'ATIVA'`; retornar 400 se não ativa
3. `SELECT numero, status FROM viagem_assentos WHERE viagem_id = $1 AND numero = ANY($2) FOR UPDATE` — verificar que todos os registros retornados têm `status = 'LIVRE'`; retornar 409 se algum não estiver livre
4. `INSERT INTO reservas (usuario_id, viagem_id, status, total_passageiros, valor_total) VALUES (...) RETURNING id` — `total_passageiros = assentos.length`, `valor_total = preco × assentos.length`, `status = 'PENDENTE'`
5. `INSERT INTO reserva_assentos (reserva_id, numero) VALUES ...` — bulk insert para cada número da lista
6. `UPDATE viagem_assentos SET status = 'RESERVADO' WHERE viagem_id = $1 AND numero = ANY($2)`
7. `COMMIT`

**Respostas:**

| Status | Corpo |
|---|---|
| 201 | `{ id, status, total_passageiros, valor_total }` |
| 400 | `{ erro: 'Dados inválidos' }` ou `{ erro: 'Viagem não está ativa' }` |
| 404 | `{ erro: 'Viagem não encontrada' }` |
| 409 | `{ erro: 'Um ou mais assentos não estão disponíveis' }` |
| 500 | `{ erro: 'Erro interno do servidor' }` |

---

#### `listarMinhas` — `GET /reservas/minhas`

**Middleware:** `auth`

**Query:**

```sql
SELECT
  r.id,
  r.status,
  r.total_passageiros,
  r.valor_total,
  r.criado_em,
  v.origem,
  v.destino,
  v.data,
  v.horario,
  v.tipo_onibus,
  ARRAY_AGG(ra.numero ORDER BY ra.numero) AS assentos
FROM reservas r
JOIN viagens v ON v.id = r.viagem_id
JOIN reserva_assentos ra ON ra.reserva_id = r.id
WHERE r.usuario_id = $1
GROUP BY r.id, v.origem, v.destino, v.data, v.horario, v.tipo_onibus
ORDER BY r.criado_em DESC
```

**Resposta 200:**

```json
{
  "reservas": [
    {
      "id": 1,
      "status": "PENDENTE",
      "total_passageiros": 2,
      "valor_total": "300.00",
      "criado_em": "2026-06-17T...",
      "origem": "São Paulo",
      "destino": "Rio de Janeiro",
      "data": "2026-07-01",
      "horario": "08:00:00",
      "tipo_onibus": "EXECUTIVO",
      "assentos": [3, 7]
    }
  ]
}
```

---

### Novo arquivo — `backend/src/routes/reservas.js`

```js
router.post('/',        auth, criar)
router.get('/minhas',   auth, listarMinhas)
```

---

### Alterar — `backend/src/app.js`

Adicionar:

```js
const reservasRoutes = require('./routes/reservas')
app.use('/reservas', reservasRoutes)
```

---

## 3. Frontend

### Novo arquivo — `frontend/src/services/reservasService.js`

```js
const API_URL = 'http://localhost:3001'

function getToken() {
  return localStorage.getItem('token')
}

export async function criarReserva({ viagem_id, assentos })
// POST /reservas com Authorization: Bearer <token>
// Body: { viagem_id, assentos }
// Throws com err.status para tratamento de 409

export async function listarMinhasReservas()
// GET /reservas/minhas com Authorization: Bearer <token>
// Retorna { reservas: [...] }
```

---

### Alterar — `frontend/src/pages/DetalhesViagem.jsx`

**Novos estados:**

| Estado | Tipo | Descrição |
|---|---|---|
| `confirmando` | boolean | `true` enquanto aguarda resposta do POST /reservas |
| `erroReserva` | string | Mensagem de erro da tentativa de reserva |
| `chaveSelector` | number | Incrementada ao receber 409, força remount do SeletorAssentos |

**Alterar onClick do botão "Reservar":**

```
1. Ler localStorage.getItem('token')
2. Se token ausente → navigate('/login')
3. Se token presente → setMostrarSeletor(true) + scroll (comportamento atual)
```

**Adicionar botão "Confirmar Reserva":**

- Exibido quando: `mostrarSeletor === true && assentosSelecionados.length > 0`
- Posição: dentro do `.detalhe-booking-card`, abaixo do botão "Reservar/Alterar seleção"
- Texto: `Confirmar ${assentosSelecionados.length} assento(s) — ${formatarPreco(total)}`
  - onde `total = assentosSelecionados.length × viagem.preco`
- Desabilitado quando `confirmando === true`
- Texto quando `confirmando`: `"Confirmando..."`
- onClick:
  1. `setConfirmando(true)`, `setErroReserva('')`
  2. Chamar `criarReserva({ viagem_id: viagem.id, assentos: assentosSelecionados })`
  3. Sucesso → `navigate('/minhas-reservas')`
  4. Erro 409 → `setErroReserva('Um ou mais assentos já foram reservados. Escolha outros assentos.')` + `setChaveSelector(k => k + 1)` + `setAssentosSelecionados([])`
  5. Outros erros → `setErroReserva(err.message)`
  6. `finally: setConfirmando(false)`

**Exibir `erroReserva`:** parágrafo de erro abaixo do botão "Confirmar Reserva", visível quando `erroReserva` não vazio.

**Passar `key={chaveSelector}` para `<SeletorAssentos>`:** força remount e recarrega assentos ao incrementar.

---

### Novo arquivo — `frontend/src/pages/MinhasReservas.jsx`

**Ao montar:**

- `const token = localStorage.getItem('token')` — se ausente, `navigate('/login')`
- Chamar `listarMinhasReservas()` e popular estado `reservas`

**Estados:**

| Estado | Tipo | Descrição |
|---|---|---|
| `reservas` | array | Lista retornada pela API |
| `carregando` | boolean | Exibe loading durante fetch |
| `erro` | string | Erro de fetch |
| `expandidaId` | number\|null | ID da reserva com detalhes expandidos |

**Layout:**

- Navbar igual às demais páginas públicas (`LeoTur` + botão "Entrar" ou nome do usuário)
- Título "Minhas Reservas"
- Estado vazio: mensagem "Você ainda não possui reservas"
- Lista de cards (um por reserva):
  - Linha resumo: `Origem → Destino | data formatada | badge de status | valor total`
  - Clique no card: toggle `expandidaId` para mostrar/esconder detalhes
  - Detalhes expandidos:
    - Horário, tipo de ônibus, assentos (ex: "3, 7"), total de passageiros, valor total

**Badge de status:**

| Status | Cor fundo | Cor texto |
|---|---|---|
| PENDENTE | `#fef9c3` | `#713f12` |
| PAGA | `#d1fae5` | `#065f46` |
| CANCELADA | `#f3f4f6` | `#6b7280` |
| ESTORNADA | `#fee2e2` | `#991b1b` |

---

### Alterar — `frontend/src/App.jsx`

Adicionar import e rota:

```jsx
import MinhasReservas from './pages/MinhasReservas'
// ...
<Route path="/minhas-reservas" element={<MinhasReservas />} />
```

---

## 4. Arquivos Alterados / Criados

| Arquivo | Ação |
|---|---|
| `database/migrations/003_reservas.sql` | Criar |
| `backend/src/controllers/reservasController.js` | Criar |
| `backend/src/routes/reservas.js` | Criar |
| `backend/src/app.js` | Alterar (registrar `/reservas`) |
| `frontend/src/services/reservasService.js` | Criar |
| `frontend/src/pages/DetalhesViagem.jsx` | Alterar (auth gate + botão confirmar) |
| `frontend/src/pages/MinhasReservas.jsx` | Criar |
| `frontend/src/App.jsx` | Alterar (nova rota `/minhas-reservas`) |

---

## 5. Segurança

- `POST /reservas` e `GET /reservas/minhas` exigem middleware `auth` — sem token retorna 401
- `listarMinhas` filtra por `req.usuario.id` — usuário não acessa reservas alheias
- Race condition resolvida com `SELECT ... FOR UPDATE` + transação — dupla reserva impossível
- Valor total calculado no backend (`preco × quantidade`) — não aceita valor enviado pelo cliente
- Frontend verifica token antes de enviar requisição; backend valida independentemente
