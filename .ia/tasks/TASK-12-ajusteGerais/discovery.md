# Discovery — TASK-012-ajusteGerais

## Objetivo

Tornar a listagem pública de viagens a página inicial do sistema (`/`), adicionando autocomplete de origem e destino com sugestões vindas de viagens ativas. A página deve ser acessível sem login.

---

## Estado Atual

| Ponto | Estado atual |
|---|---|
| Rota `/` | Redireciona para `/login` (`<Navigate to="/login" replace />` em `App.jsx`) |
| Rota `/viagens` | Renderiza `ViagensPublicas.jsx` — página de listagem pública já funcional |
| Campos origem/destino | `<input type="text">` simples, sem sugestões |
| Header | Possui apenas link "Entrar" (login) — sem link para Cadastro |
| Backend público | `GET /publico/viagens` já filtra por `status = 'ATIVA'` |
| Endpoint de sugestões | Não existe — precisa ser criado |

---

## Módulos Impactados

### Frontend

| Módulo | Situação | O que muda |
|---|---|---|
| `frontend/src/App.jsx` | Alterar | `/` passa a renderizar `<ViagensPublicas />` em vez de redirecionar para `/login` |
| `frontend/src/pages/ViagensPublicas.jsx` | Alterar | Campos origem/destino com autocomplete; link "Cadastro" no header |
| `frontend/src/services/publicoService.js` | Alterar | Nova função `buscarSugestoes()` → `GET /publico/sugestoes` |

### Backend

| Módulo | Situação | O que muda |
|---|---|---|
| `backend/src/controllers/publicoController.js` | Alterar | Nova função `sugestoes` — retorna origens e destinos distintos de viagens ATIVAS |
| `backend/src/routes/publico.js` | Alterar | Nova rota `GET /sugestoes` |

### Database

Nenhuma alteração de schema. Apenas nova query de leitura sobre `viagens` existente.

---

## Tabelas Impactadas

| Tabela | Impacto |
|---|---|
| `viagens` | Leitura — `SELECT DISTINCT origem`, `SELECT DISTINCT destino` com filtro `status = 'ATIVA'` |

---

## Integrações Impactadas

Nenhuma integração externa impactada. Tudo é leitura de dados internos.

---

## Dependências

| Dependência | Status |
|---|---|
| TASK-007 — `ViagensPublicas.jsx` e `GET /publico/viagens` | Entregue |
| `publicoController.js` e `publicoService.js` já existem | Disponível |

---

## Riscos

| Risco | Descrição |
|---|---|
| **Regressão em `/viagens`** | `ViagensPublicas.jsx` é alterado — mudanças nos campos origem/destino podem impactar o comportamento atual dos filtros de texto |
| **Chamada extra na carga inicial** | Autocomplete requer um fetch adicional ao montar (`GET /publico/sugestoes`). Se não houver viagens ativas, a lista de sugestões será vazia — comportamento esperado, não é erro |
| **Rota `/` muda de comportamento** | Usuário que acessava `/` era redirecionado para login; agora verá a listagem. Links externos ou favoritos para `/` mudarão de destino — impacto esperado e intencional |
| **Rota `/viagens` fica duplicada** | Após a mudança, `/` e `/viagens` renderizam o mesmo componente. A decisão de manter ou redirecionar `/viagens` → `/` deve ser tomada na spec |

---

## Fora do Escopo

- Reserva, seleção de assentos, pagamento
- Alterar fluxo de autenticação ou cadastro
- Viagens com status diferente de `ATIVA`
- Paginação da listagem
