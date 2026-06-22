# Story — TASK-010-selecaovisual

## US-01 — Visualizar mapa de assentos do ônibus

**Como** usuário,
**quero** ver o mapa visual dos assentos do ônibus da viagem escolhida,
**para que** eu possa entender a disposição dos assentos antes de selecionar.

### Critérios de aceitação

- O mapa é exibido na página de detalhes da viagem (ou em etapa dedicada do fluxo de reserva)
- Os assentos são carregados via `GET /viagens/:id/assentos`
- O layout visual se adapta ao tipo do ônibus (CONVENCIONAL, EXECUTIVO, SEMI_LEITO, LEITO, LEITO_CAMA)
- O mapa exibe corredor entre as colunas de assentos
- Cada assento exibe seu número

---

## US-02 — Identificar estado visual de cada assento

**Como** usuário,
**quero** que cada assento tenha uma cor ou ícone diferente conforme seu estado,
**para que** eu saiba imediatamente quais estão disponíveis, ocupados ou bloqueados.

### Critérios de aceitação

- Assento LIVRE: cor verde (ou neutro claro) — clicável
- Assento OCUPADO: cor vermelha (ou escura) — não clicável
- Assento BLOQUEADO: cor cinza — não clicável
- Assento SELECIONADO (pelo próprio usuário): cor azul (ou destaque) — clicável para desselecionar
- Legenda dos estados exibida próxima ao mapa

---

## US-03 — Selecionar assento disponível

**Como** usuário,
**quero** clicar em um assento LIVRE para selecioná-lo,
**para que** eu possa indicar qual assento desejo reservar.

### Critérios de aceitação

- Clicar em assento LIVRE muda seu estado visual para SELECIONADO
- É possível selecionar mais de um assento (múltipla seleção)
- Contador de assentos selecionados é exibido
- Seleção é mantida em estado local (não persiste ainda — reserva é task futura)

---

## US-04 — Desselecionar assento

**Como** usuário,
**quero** clicar novamente em um assento SELECIONADO para desfazer a seleção,
**para que** eu possa corrigir minha escolha antes de prosseguir.

### Critérios de aceitação

- Clicar em assento SELECIONADO volta seu estado para LIVRE
- O contador de selecionados atualiza imediatamente

---

## US-05 — Impedir seleção de assentos inválidos

**Como** sistema,
**quero** impedir que o usuário clique em assentos OCUPADOS ou BLOQUEADOS,
**para que** não seja possível tentar reservar assentos indisponíveis.

### Critérios de aceitação

- Clique em assento OCUPADO não tem efeito
- Clique em assento BLOQUEADO não tem efeito
- Cursor muda para `not-allowed` em assentos indisponíveis

---

## US-06 — Layout responsivo

**Como** usuário acessando pelo celular,
**quero** que o mapa de assentos seja legível e utilizável em tela pequena,
**para que** eu possa selecionar assentos confortavelmente no mobile.

### Critérios de aceitação

- O mapa de assentos se adapta a telas pequenas sem overflow horizontal
- Assentos têm tamanho mínimo clicável no mobile (touch-friendly)
- Layout funciona em portrait e landscape

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Estados válidos | LIVRE, OCUPADO, BLOQUEADO, SELECIONADO (local) |
| Selecionável | Apenas assentos com status LIVRE podem ser selecionados |
| Layouts por tipo | CONVENCIONAL, EXECUTIVO, SEMI_LEITO, LEITO, LEITO_CAMA possuem layouts distintos |
| Sem persistência | Seleção é local — reserva é responsabilidade de task futura |
| Legenda | Exibida junto ao mapa |

---

## Definição de Concluído

- Mapa visual exibido com layout correto por tipo de ônibus
- Estados visuais distintos e legenda visível
- Seleção e desseleção funcionam corretamente
- Assentos inválidos não são clicáveis
- Layout responsivo em mobile e desktop
- Dados carregados de `GET /viagens/:id/assentos`
