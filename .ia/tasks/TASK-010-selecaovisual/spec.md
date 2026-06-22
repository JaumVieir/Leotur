# Spec — TASK-010-selecaovisual

## 1. Banco de Dados

Nenhuma alteração. Dados consumidos via `GET /viagens/:id/assentos` (TASK-009).

---

## 2. Backend

Nenhuma alteração. Endpoint público já existe.

---

## 3. Frontend

### Novo componente — `frontend/src/components/SeletorAssentos/SeletorAssentos.jsx`

Componente reutilizável que recebe props e renderiza o mapa visual de assentos.

**Props:**

| Prop | Tipo | Descrição |
|---|---|---|
| `viagemId` | number | ID da viagem — usado para buscar assentos |
| `tipoOnibus` | string | Tipo do ônibus — define o layout da grade |
| `onSelecaoChange` | function | Callback chamado com array de números selecionados |

**Estado interno:**

| Estado | Tipo | Descrição |
|---|---|---|
| `assentos` | array | Lista de `{ numero, status }` vinda da API |
| `selecionados` | Set\<number\> | Números dos assentos selecionados pelo usuário |
| `carregando` | boolean | Exibe skeleton/loader durante fetch |
| `erro` | string | Mensagem de erro se fetch falhar |

**Comportamento:**

- Ao montar: chama `GET /viagens/:id/assentos` e popula `assentos`
- Clicar em assento LIVRE: adiciona ao Set `selecionados`, status visual vira SELECIONADO
- Clicar em assento SELECIONADO: remove do Set, status visual volta para LIVRE
- Clicar em OCUPADO ou BLOQUEADO: nenhuma ação

**Status visual de cada assento:**

| Status API | Selecionado pelo user | Estado visual |
|---|---|---|
| LIVRE | não | `livre` |
| LIVRE | sim | `selecionado` |
| OCUPADO | — | `ocupado` |
| BLOQUEADO | — | `bloqueado` |
| RESERVADO | — | `ocupado` (mesmo visual) |

---

### Novo arquivo — `frontend/src/components/SeletorAssentos/SeletorAssentos.css`

Classes CSS:

| Classe | Aplicação |
|---|---|
| `.seletor-wrapper` | Container do componente |
| `.seletor-onibus` | Container da grade do ônibus |
| `.seletor-frente` | Faixa indicando frente do ônibus |
| `.seletor-grade` | Grid de linhas de assentos |
| `.seletor-linha` | Uma linha de assentos (flex row) |
| `.seletor-corredor` | Espaço de corredor entre colunas |
| `.seletor-assento` | Assento individual |
| `.seletor-assento.livre` | Verde claro — clicável |
| `.seletor-assento.ocupado` | Vermelho claro — cursor not-allowed |
| `.seletor-assento.bloqueado` | Cinza — cursor not-allowed |
| `.seletor-assento.selecionado` | Azul — clicável (para desselecionar) |
| `.seletor-legenda` | Container da legenda de estados |
| `.seletor-contador` | Exibe "X assento(s) selecionado(s)" |

---

### Configuração de layouts por tipo de ônibus

Definida em constante dentro do componente:

| Tipo | Colunas esquerda | Colunas direita | Assentos por fileira |
|---|---|---|---|
| CONVENCIONAL | 2 | 2 | 4 |
| EXECUTIVO | 2 | 2 | 4 |
| SEMI_LEITO | 2 | 2 | 4 |
| LEITO | 2 | 1 | 3 |
| LEITO_CAMA | 1 | 1 | 2 |

Numeração: sequencial da frente para o fundo, da esquerda para a direita em cada fileira.

---

### Alterar — `frontend/src/services/publicoService.js`

Adicionar função:

```js
export async function listarAssentos(viagemId) // GET /viagens/:id/assentos
```

Sem token (rota pública).

---

### Alterar — `frontend/src/pages/DetalhesViagem.jsx`

- Adicionar estado `mostrarSeletor` (boolean, default `false`)
- Botão "Reservar" (quando ativa): ao clicar, define `mostrarSeletor = true` e faz scroll suave até o seletor
- Quando `mostrarSeletor === true`: renderizar `<SeletorAssentos>` abaixo do card de booking
- Passar `viagemId={viagem.id}` e `tipoOnibus={viagem.tipo_onibus}`
- Exibir resumo dos assentos selecionados abaixo do seletor (ex: "Assentos 3 e 7 selecionados — R$ 300,00")

---

## 4. Arquivos Alterados / Criados

| Arquivo | Ação |
|---|---|
| `frontend/src/components/SeletorAssentos/SeletorAssentos.jsx` | Criar |
| `frontend/src/components/SeletorAssentos/SeletorAssentos.css` | Criar |
| `frontend/src/services/publicoService.js` | Alterar (nova função) |
| `frontend/src/pages/DetalhesViagem.jsx` | Alterar (integrar seletor) |

---

## 5. Segurança

- Endpoint consumido é público — sem token
- Seleção é puramente local (estado React) — nada persiste ainda
- Validação de status feita no frontend para UX; backend não aceita reservas inválidas (task futura)
