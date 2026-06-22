# Story — TASK-013-UXRefinamento

## US-01 — Ver viagens ordenadas automaticamente por proximidade

**Como** usuário,
**quero** que a listagem de viagens sempre apareça ordenada da mais próxima para a mais distante,
**para que** eu veja primeiro as viagens com menor tempo de espera sem precisar configurar nada.

### Critérios de aceitação

- A listagem é sempre ordenada por data e horário crescentes (mais próxima primeiro)
- Não existe nenhuma opção para alterar a ordenação
- A ordenação é aplicada em todas as situações: carga inicial, busca com filtros e limpeza de filtros

---

## US-02 — Buscar viagens com filtros simplificados

**Como** usuário,
**quero** buscar viagens apenas por origem, destino e data,
**para que** a experiência de busca seja simples e direta.

### Critérios de aceitação

- O formulário de busca contém apenas os campos: Origem, Destino e Data a partir de
- Não existe campo de preço mínimo
- Não existe campo de preço máximo
- Não existe campo de tipo de ônibus
- Não existe seletor de ordenação
- Aplicar os filtros restantes (origem, destino, data) atualiza a listagem normalmente
- Limpar os filtros restaura a listagem completa de viagens ativas, ordenada cronologicamente

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Ordenação fixa | A listagem pública de viagens é sempre ordenada por `data ASC, horario ASC` — sem exceção |
| Filtros disponíveis | Apenas origem, destino e data a partir de |
| Viagens exibidas | Apenas viagens com status `ATIVA` |
| Sem controle de ordenação | O usuário não tem e não precisa de opção para mudar a ordenação |

---

## Definição de Concluído

- Formulário de busca exibe apenas origem, destino e data
- Campos de preço mínimo, preço máximo, tipo de ônibus e ordenação não existem na interface
- Resultados sempre chegam ordenados cronologicamente (mais próximo primeiro)
- Filtros de origem, destino e data continuam funcionando corretamente
- Backend não aceita nem processa parâmetros de preço, tipo ou ordenação
