# Discovery — TASK-009-modeloassento

## Objetivo

Criar a estrutura de dados para assentos por viagem: geração automática ao criar uma viagem, status por assento e bloqueio administrativo.

---

## Contexto

A tabela `assentos` existente (TASK-002) armazena assentos em nível de **ônibus** (template do veículo). Esta task requer uma estrutura em nível de **viagem** — cada viagem precisa de seus próprios registros de assento com status independente.

Será criada uma nova tabela `viagem_assentos` que representa a disponibilidade real de cada assento em cada viagem.

**Geração automática:** ao criar uma viagem (`POST /viagens`), o sistema deve inserir automaticamente `total_assentos` registros em `viagem_assentos` com status `LIVRE`. A quantidade vem de `onibus.total_assentos`.

Exemplos de referência do task:
- SEMI_LEITO → 42 assentos
- LEITO → 28 assentos
- LEITO_CAMA → 24 assentos

(Estes valores devem estar cadastrados no campo `total_assentos` do ônibus.)

---

## Módulos Impactados

### Banco de Dados

- **Nova tabela:** `viagem_assentos` (viagem_id, numero, status)
- **Nova migration:** `002_viagem_assentos.sql`
- Tabela `assentos` (por ônibus) permanece sem alteração

### Backend

- **Alterar** `viagensController.js` — após criar viagem, gerar registros em `viagem_assentos`
- **Alterar** `viagensController.js` — após editar viagem com novo ônibus, decisão: regenerar ou manter assentos existentes (a definir na spec)
- **Novo endpoint admin:** bloquear/desbloquear assento — `PATCH /viagens/:id/assentos/:numero/status`
- `app.js` — sem alteração (rota `/viagens` já registrada)

### Frontend

- Fora do escopo desta task (interface visual é TASK-010)

---

## Regras de Negócio Identificadas

| Regra | Detalhe |
|---|---|
| Status válidos | LIVRE, OCUPADO, BLOQUEADO, RESERVADO |
| Status padrão | Assento criado sempre como LIVRE |
| Geração automática | Ao criar viagem, gerar `total_assentos` registros em `viagem_assentos` |
| Numeração | Assentos numerados de 1 a `total_assentos` |
| Bloqueio admin | Apenas ADMIN pode alterar status para BLOQUEADO |
| Assentos por viagem | Cada viagem possui seus próprios registros — independentes de outras viagens |

---

## Riscos

| Risco | Descrição |
|---|---|
| Edição de viagem com novo ônibus | Se o ônibus for trocado, `total_assentos` pode mudar — definir comportamento na spec |
| Geração dentro da transação | A inserção dos assentos deve ser atômica com a criação da viagem — falha parcial deve reverter tudo |
| Volume de dados | Uma viagem com 42 assentos gera 42 registros — aceitável para o escopo atual |

---

## Dependências

| Dependência | Status |
|---|---|
| TASK-002 — Tabelas `viagens` e `onibus` | Concluído |
| TASK-003 — Auth middleware | Concluído |
| TASK-005-onibus — `adminAuth` | Concluído |
| TASK-006-viagens — `viagensController.js` | Concluído (será alterado) |

---

## Fora do Escopo

- Interface visual de seleção de assentos (TASK-010)
- Reserva de assentos (task futura)
- Pagamento
