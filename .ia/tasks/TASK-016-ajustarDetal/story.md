# Story — TASK-016-ajustarDetal

## US-01 — Navegar na página de detalhes sem scroll horizontal

**Como** usuário,
**quero** que a página de detalhes da viagem caiba na tela sem scroll lateral,
**para que** eu possa ver todas as informações e selecionar assentos sem desconforto visual.

### Critérios de aceitação

- A página de detalhes não produz scroll horizontal em nenhuma resolução
- O conteúdo (imagem/seletor, informações, card de reserva) permanece dentro dos limites da tela
- Em resoluções intermediárias (768px–1024px), o layout se adapta sem vazar para fora

---

## US-02 — Ver o seletor de assentos proporcional ao espaço disponível

**Como** usuário,
**quero** que o componente gráfico do ônibus caiba dentro da área destinada a ele,
**para que** ele não empurre o restante do conteúdo para fora da tela.

### Critérios de aceitação

- O seletor de assentos não ultrapassa a largura da coluna em que está inserido
- Os assentos permanecem clicáveis e legíveis
- Em telas menores, o seletor ocupa a largura disponível sem transbordar

---

## US-03 — Layout responsivo em desktop e mobile

**Como** usuário,
**quero** que a página de detalhes funcione corretamente em todas as resoluções comuns,
**para que** eu possa usar o sistema tanto no celular quanto no computador.

### Critérios de aceitação

- Em desktop (≥1025px): layout de 3 colunas mantido (imagem/seletor | informações | card de reserva)
- Em tablet/intermediário (768px–1024px): layout se adapta para 2 colunas ou empilhado, sem overflow
- Em mobile (≤767px): layout de 1 coluna, comportamento atual preservado
- O menu não é afetado em nenhuma resolução

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Sem scroll horizontal | A página não deve produzir barra de scroll lateral em nenhuma resolução |
| Seletor contido | O componente do ônibus deve respeitar os limites do seu container |
| Funcionalidade preservada | Seleção de assentos, reserva e navegação continuam funcionando normalmente |
| Menu intocado | Nenhuma alteração no nav ou hero da página |

---

## Definição de Concluído

- Nenhum scroll horizontal na página de detalhes em desktop, tablet e mobile
- Seletor de assentos contido na sua área em todas as resoluções
- Layout em 3 colunas preservado em desktop (≥1025px)
- Layout intermediário adicionado para tablet sem overflow
- Layout mobile de 1 coluna preservado (comportamento atual)
- Funcionalidade de seleção e reserva de assentos inalterada
