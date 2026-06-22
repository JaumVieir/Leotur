# Discovery — TASK-007-listagemviagens

## Objetivo

Permitir que visitantes (sem login) visualizem viagens disponíveis com pesquisa, filtros e ordenação.

---

## Contexto

As tabelas `viagens` e `onibus` já existem com todos os campos necessários. As rotas de `/viagens` existentes são protegidas por `auth` + `adminAuth` — esta task requer um **endpoint público separado**, sem autenticação.

A listagem deve exibir `tipo` do ônibus (campo em `onibus`, adicionado em TASK-005) e "quantidade aproximada de assentos disponíveis". Como a tabela de reservas ainda não existe, este valor será `total_assentos` do ônibus. Quando as reservas forem implementadas, o campo será recalculado.

---

## Módulos Impactados

### Backend

- Novo endpoint público: `GET /publico/viagens` — sem middleware de autenticação
- Novo arquivo: `backend/src/routes/publico.js`
- Novo arquivo ou função no controller: lógica de listagem pública com filtros
- `app.js` — registro da nova rota `/publico`

### Frontend

- Nova página pública: listagem de viagens (`/viagens`)
- Pesquisa por origem/destino
- Filtros: data, preço (faixa), tipo de ônibus
- Ordenação: data, preço
- Layout responsivo (mobile, tablet, desktop)
- Novo serviço: `publicoService.js` (ou função em serviço existente)
- Atualização de `App.jsx` — nova rota pública

### Banco de Dados

- `viagens` — leitura (apenas `status = 'ATIVA'`)
- `onibus` — leitura via JOIN (campos: `tipo`, `total_assentos`)

---

## Regras de Negócio Identificadas

| Regra | Detalhe |
|---|---|
| Sem autenticação | Visitante acessa sem token — nenhum middleware de auth |
| Apenas ATIVA | Filtro fixo `status = 'ATIVA'` no backend — nunca expõe PAUSADA, SUSPENSA, CANCELADA ou FINALIZADA |
| Assentos disponíveis | Exibir `total_assentos` do ônibus enquanto reservas não existem |
| Campos exibidos | origem, destino, data, horario, preco, tipo do ônibus, total_assentos |
| Pesquisa | Por origem e/ou destino (busca parcial, case-insensitive) |
| Filtros | Data, faixa de preço, tipo de ônibus |
| Ordenação | Por data (padrão) ou preço |

---

## Integrações Impactadas

Nenhuma integração externa. Futuramente, o campo "assentos disponíveis" passará a ser calculado com base nas reservas confirmadas.

---

## Riscos

| Risco | Descrição |
|---|---|
| Rota pública sem rate limit | Endpoint sem auth pode ser abusado — mitigação futura |
| Assentos disponíveis impreciso | Sem tabela de reservas, exibe `total_assentos` como aproximação — documentar como comportamento temporário |
| Conflito de rota `/viagens` | Rota admin existente usa o mesmo prefixo — usar `/publico/viagens` para evitar conflito |

---

## Dependências

| Dependência | Status |
|---|---|
| TASK-002 — Schema `viagens` | Concluído |
| TASK-005-onibus — campo `tipo` em `onibus` | Concluído |
| TASK-006-viagens — dados de viagens cadastrados | Concluído |

---

## Fora do Escopo

- Reserva de assentos
- Pagamento
- Seleção de assentos
- Área administrativa
- Detalhes completos da viagem (página de detalhe — task futura)
