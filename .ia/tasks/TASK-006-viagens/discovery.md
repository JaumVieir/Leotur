# Discovery — TASK-006-viagens

## Objetivo

Permitir que administradores criem e gerenciem viagens disponíveis para venda: cadastro, edição, listagem e alteração de status. Cada viagem deve estar associada a um ônibus ativo.

---

## Contexto

A tabela `viagens` já existe no banco (TASK-002) com todos os campos necessários: `id`, `onibus_id`, `origem`, `destino`, `data`, `horario`, `preco`, `status`, `criado_em`.

**Nenhuma migration é necessária** — schema já está compatível com o escopo desta task.

Dependências já implementadas:
- Middleware `auth` (TASK-003)
- Middleware `adminAuth` (TASK-005-onibus)
- Tabela `onibus` com campo `ativo` (TASK-005-onibus)

---

## Módulos Impactados

### Backend

- Novo controller: `viagensController.js`
- Nova rota: `/viagens` (protegida por `auth` + `adminAuth`)
- `app.js` — registro da nova rota
- Consulta à tabela `onibus` (somente ônibus ativos disponíveis para associação)

### Frontend

- Nova página: listagem de viagens (admin)
- Nova página: formulário de cadastro/edição de viagem (com select de ônibus ativos)
- Novo serviço: `viagensService.js`
- Atualização do `App.jsx` — novas rotas

### Banco de Dados

- `viagens` — leitura e escrita (CREATE, READ, UPDATE, alteração de status)
- `onibus` — leitura (filtro `ativo = true` ao associar ônibus)

---

## Regras de Negócio Identificadas

| Regra | Detalhe |
|---|---|
| Ônibus ativo obrigatório | Apenas ônibus com `ativo = true` podem ser associados a uma viagem |
| Status controlado | Apenas os 5 valores permitidos: ATIVA, PAUSADA, FINALIZADA, SUSPENSA, CANCELADA |
| Status padrão | Nova viagem criada com status ATIVA |
| Campos obrigatórios | origem, destino, data, horario, preco, onibus_id |
| Acesso restrito | Apenas ADMIN acessa as rotas de gestão de viagens |

---

## Integrações Impactadas

Nenhuma integração externa nesta task. A listagem de viagens ativas será consumida futuramente pela tela de consulta pública (usuários não logados) e pelo fluxo de reservas.

---

## Riscos

| Risco | Descrição |
|---|---|
| Ônibus desativado após vínculo | Se ônibus for desativado depois de já estar em viagem ativa, a viagem permanece — apenas novas criações são bloqueadas |
| Status inválido via API | Validar enum de status no controller, não confiar no banco apenas |
| Exclusão de viagem com reservas | Fora do escopo desta task — comportamento de cancelamento com reservas pertence às tasks de reservas/pagamentos |

---

## Dependências

| Dependência | Status |
|---|---|
| TASK-002 — Schema `viagens` | Concluído |
| TASK-003 — Auth middleware | Concluído |
| TASK-005-onibus — `adminAuth` + campo `ativo` em `onibus` | Concluído |

---

## Fora do Escopo

- Seleção de assentos
- Reservas
- Pagamentos
- Listagem pública de viagens (usuários sem login)
- Dashboard
