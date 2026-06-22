# Discovery — TASK-013-UXRefinamento

## Objetivo

Simplificar a listagem pública de viagens removendo os filtros de preço, tipo de ônibus e ordenação manual, fixando a ordenação sempre como cronológica crescente (data + horário mais próximos primeiro).

---

## Estado Atual

### `frontend/src/pages/ViagensPublicas.jsx`

`FORM_VAZIO` contém: `origem`, `destino`, `data_de`, `preco_min`, `preco_max`, `tipo`, `ordem`

Campos renderizados no formulário:
| Campo | Tipo | Status após TASK-013 |
|---|---|---|
| Origem | input text | Manter |
| Destino | input text | Manter |
| Data a partir de | input date | Manter |
| Tipo de ônibus | select | **Remover** |
| Preço mínimo | input number | **Remover** |
| Preço máximo | input number | **Remover** |
| Ordenar por | select | **Remover** |

### `backend/src/controllers/publicoController.js`

`listarPublico` lê os parâmetros `origem`, `destino`, `data_de`, `preco_min`, `preco_max`, `tipo` e `ordem` da query string.

O parâmetro `ordem` é resolvido via `ORDENS_VALIDAS` com fallback para `data_asc`. Atualmente, se `ordem` não for enviado, já aplica `data_asc` como default.

---

## Módulos Impactados

### Frontend

| Módulo | Situação | O que muda |
|---|---|---|
| `frontend/src/pages/ViagensPublicas.jsx` | Alterar | Remover campos `preco_min`, `preco_max`, `tipo`, `ordem` do estado, do `FORM_VAZIO` e do JSX |

### Backend

| Módulo | Situação | O que muda |
|---|---|---|
| `backend/src/controllers/publicoController.js` | Alterar | Remover suporte aos parâmetros `preco_min`, `preco_max`, `tipo` e `ordem`; fixar `ORDER BY v.data ASC, v.horario ASC` |

---

## Tabelas Impactadas

Nenhuma alteração de schema. A tabela `viagens` continua sendo lida com os mesmos campos.

---

## Integrações Impactadas

Nenhuma integração externa impactada.

---

## Dependências

| Dependência | Status |
|---|---|
| TASK-012 — `ViagensPublicas.jsx` já foi alterado (autocomplete origem/destino, header) | Concluído |
| `publicoController.js` — função `listarPublico` existente | Disponível |

---

## Riscos

| Risco | Descrição |
|---|---|
| **Regressão nos filtros restantes** | `ViagensPublicas.jsx` sofreu alterações na TASK-012 (autocomplete); o estado `FORM_VAZIO` e o formulário precisam ser editados cuidadosamente para não romper os campos de origem/destino com autocomplete |
| **Parâmetros enviados por clientes externos** | Se algum cliente externo (bookmark, URL compartilhada) passar `?tipo=EXECUTIVO&preco_min=100` diretamente, o backend ignorará esses parâmetros após a remoção — comportamento esperado e seguro |
| **Limpeza do estado** | Se `FORM_VAZIO` ainda contiver `preco_min`, `preco_max`, `tipo` ou `ordem`, esses valores serão enviados desnecessariamente na query string — precisam ser removidos do objeto |

---

## Fora do Escopo

- Reservas, pagamentos, autenticação, cadastro de viagens
- Novos filtros ou novos critérios de ordenação
- Alteração no comportamento de campos que permanecem (origem, destino, data)
