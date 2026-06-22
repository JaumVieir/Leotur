# Story — TASK-007-listagemviagens

## US-01 — Visualizar listagem de viagens disponíveis

**Como** visitante (sem login),
**quero** ver as viagens disponíveis,
**para que** eu possa encontrar uma viagem de meu interesse.

### Critérios de aceitação

- Visitante acessa a listagem sem precisar fazer login
- Não há redirecionamento para tela de autenticação
- Apenas viagens com status ATIVA são exibidas
- Cada item da listagem exibe: origem, destino, data, horário, preço, tipo do ônibus, quantidade de assentos disponíveis
- Viagens PAUSADAS, SUSPENSAS, CANCELADAS e FINALIZADAS não aparecem

---

## US-02 — Pesquisar viagens por origem e destino

**Como** visitante,
**quero** pesquisar viagens por origem e/ou destino,
**para que** eu encontre rapidamente as rotas que me interessam.

### Critérios de aceitação

- Campo de pesquisa por origem (busca parcial, sem distinção de maiúsculas/minúsculas)
- Campo de pesquisa por destino (busca parcial, sem distinção de maiúsculas/minúsculas)
- Resultados atualizam ao pesquisar
- Sem resultados exibe mensagem informativa

---

## US-03 — Filtrar viagens

**Como** visitante,
**quero** filtrar viagens por critérios específicos,
**para que** eu refine minha busca conforme minha necessidade.

### Critérios de aceitação

- Filtro por data (a partir de uma data específica)
- Filtro por faixa de preço (preço mínimo e/ou máximo)
- Filtro por tipo de ônibus (CONVENCIONAL, EXECUTIVO, SEMI_LEITO, LEITO, LEITO_CAMA)
- Filtros podem ser combinados entre si e com a pesquisa
- Botão para limpar filtros retorna à listagem completa

---

## US-04 — Ordenar viagens

**Como** visitante,
**quero** ordenar os resultados,
**para que** eu veja primeiro as viagens mais relevantes para mim.

### Critérios de aceitação

- Ordenação por data (padrão: mais próxima primeiro)
- Ordenação por preço (crescente ou decrescente)
- Ordenação mantida ao aplicar filtros

---

## US-05 — Layout responsivo

**Como** visitante acessando pelo celular, tablet ou desktop,
**quero** que a listagem se adapte ao meu dispositivo,
**para que** eu tenha boa experiência em qualquer tela.

### Critérios de aceitação

- Layout funciona em mobile (< 576px), tablet (576px–991px) e desktop (≥ 992px)
- Cards ou linhas de viagem legíveis em telas pequenas
- Pesquisa, filtros e ordenação acessíveis em todas as resoluções

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Sem autenticação | Rota pública — nenhum token exigido |
| Apenas ATIVA | Status fixo no backend — nunca expõe outros status |
| Assentos disponíveis | Exibir `total_assentos` do ônibus (aproximação até reservas serem implementadas) |
| Pesquisa case-insensitive | Busca por origem/destino ignora maiúsculas/minúsculas |
| Filtros combináveis | Pesquisa + filtros + ordenação funcionam juntos |

---

## Definição de Concluído

- Visitante acessa `/viagens` sem login e vê apenas viagens ATIVAS
- Pesquisa por origem/destino funciona
- Filtros por data, preço e tipo funcionam combinados
- Ordenação por data e preço funciona
- Layout responsivo em mobile, tablet e desktop
