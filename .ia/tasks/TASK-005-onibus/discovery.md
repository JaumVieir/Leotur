# Discovery — TASK-005-onibus

## Objetivo

Permitir que administradores gerenciem os ônibus disponíveis para utilização nas viagens: cadastro, listagem, edição e desativação.

---

## Contexto

A tabela `onibus` já existe no banco (TASK-002) com os campos: `id`, `identificador`, `placa`, `marca`, `modelo`, `total_assentos`, `criado_em`.

**Lacunas identificadas no schema atual em relação ao task:**

- Campo `tipo` não existe em `onibus` — o task exige tipo com valores controlados (CONVENCIONAL, EXECUTIVO, SEMI_LEITO, LEITO, LEITO_CAMA)
- Campo `ativo` não existe — o task exige desativação de ônibus (soft delete)

Será necessária **migration** para adicionar esses dois campos.

---

## Módulos Impactados

### Backend

- Migration: adicionar `tipo` e `ativo` à tabela `onibus`
- Novo controller: `onibusController.js`
- Nova rota: `/onibus` (protegida por `auth` + validação de perfil ADMIN)
- Middleware `auth` já existe (TASK-003) — reutilizado
- `app.js` — registro da nova rota

### Frontend

- Nova página: listagem de ônibus (admin)
- Nova página: formulário de cadastro/edição de ônibus
- Atualização do `App.jsx` — novas rotas
- Novo serviço: `onibusService.js`

### Banco de Dados

- `onibus` — leitura e escrita (CREATE, READ, UPDATE, DEACTIVATE)
- `viagens` — leitura (para validar que ônibus desativado não seja vinculado a nova viagem)

---

## Regras de Negócio Identificadas

| Regra | Detalhe |
|---|---|
| Tipos válidos | CONVENCIONAL, EXECUTIVO, SEMI_LEITO, LEITO, LEITO_CAMA |
| Ônibus desativado | Não pode ser vinculado a novas viagens |
| Ônibus desativado | Permanece no banco (soft delete — sem exclusão física) |
| Rotas admin | Apenas perfil ADMIN acessa — usuários comuns recebem 403 |

---

## Integrações Impactadas

Nenhuma integração externa. A listagem de ônibus ativos será consumida por TASK-005-viagens ao associar ônibus a uma viagem.

---

## Riscos

| Risco | Descrição |
|---|---|
| Schema desatualizado | `tipo` e `ativo` não existem na tabela atual — migration obrigatória antes do backend |
| Ônibus desativado em viagem ativa | Se ônibus for desativado e já estiver em viagem ativa, definir comportamento (bloqueio ou apenas impede novas vinculações) |
| Rota sem proteção ADMIN | Todas as rotas de escrita devem validar perfil ADMIN além do token JWT |

---

## Dependências

| Dependência | Status |
|---|---|
| TASK-002 — Schema banco (`onibus`) | Concluído |
| TASK-003 — Auth middleware | Concluído |
| TASK-005-viagens | Consome lista de ônibus ativos deste task |

---

## Fora do Escopo

- Cadastro de viagens (TASK-005-viagens)
- Reserva de assentos (futuro)
- Pagamentos (futuro)
- Dashboard (futuro)
- Gestão de assentos individuais por ônibus (futuro)
