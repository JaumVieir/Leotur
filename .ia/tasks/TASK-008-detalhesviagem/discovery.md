# Discovery — TASK-008-detalhesviagem

## Objetivo

Permitir que visitantes (sem login) visualizem todas as informações de uma viagem específica antes de decidir reservar.

---

## Contexto

A rota pública `/publico/viagens` já existe (TASK-007) com listagem e filtros. Esta task estende o mesmo prefixo público com um endpoint de detalhe por ID: `GET /publico/viagens/:id`.

A página de detalhe expõe mais campos que a listagem (ex: status da viagem) e adiciona o botão "Reservar", que será desabilitado se o status não for ATIVA.

Como reservas ainda não existem, a "quantidade disponível de assentos" = `total_assentos` do ônibus. Quando as reservas forem implementadas, este cálculo será atualizado.

---

## Módulos Impactados

### Backend

- Nova função `buscarPublico` no controller existente `publicoController.js`
- Nova rota `GET /publico/viagens/:id` em `routes/publico.js` — sem autenticação
- Nenhum novo arquivo necessário no backend

### Frontend

- Nova página pública: `frontend/src/pages/DetalhesViagem.jsx`
- Rota `/viagens/:id` — sem autenticação
- Atualização de `App.jsx`
- O botão "Reservar" é exibido sempre, mas desabilitado se status ≠ ATIVA

### Banco de Dados

- `viagens` — leitura por ID
- `onibus` — leitura via JOIN (tipo, total_assentos)

---

## Regras de Negócio Identificadas

| Regra | Detalhe |
|---|---|
| Sem autenticação | Rota pública — nenhum token exigido |
| Viagem não encontrada | Retornar 404 — frontend exibe página de erro amigável |
| Reservar desabilitado | Botão desabilitado se status for PAUSADA, SUSPENSA, CANCELADA ou FINALIZADA |
| Assentos disponíveis | `total_assentos` do ônibus (aproximação até reservas existirem) |
| Campos exibidos | origem, destino, data, horario, preco, tipo do ônibus, total_assentos, assentos_disponiveis, status |

---

## Integrações Impactadas

Nenhuma integração externa. Futuramente o botão "Reservar" navegará para o fluxo de seleção de assentos (TASK-009/010).

---

## Riscos

| Risco | Descrição |
|---|---|
| Status exposto publicamente | O campo `status` é exibido na página de detalhe — necessário para controlar o botão de reserva |
| Assentos imprecisos | Sem reservas, exibir `total_assentos` como disponível pode enganar o usuário — considerar label "aproximado" |

---

## Dependências

| Dependência | Status |
|---|---|
| TASK-002 — Schema `viagens` e `onibus` | Concluído |
| TASK-005-onibus — campo `tipo` em `onibus` | Concluído |
| TASK-007 — Rota pública `/publico/viagens` | Concluído |

---

## Fora do Escopo

- Seleção de assentos (TASK-009/010)
- Criação de reserva
- Pagamentos
