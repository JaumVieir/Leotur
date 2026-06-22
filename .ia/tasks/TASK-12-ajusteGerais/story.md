# Story — TASK-012-ajusteGerais

## US-01 — Acessar a listagem de viagens sem fazer login

**Como** visitante,
**quero** que a página inicial do sistema exiba as viagens disponíveis,
**para que** eu possa explorar as opções sem precisar criar conta ou fazer login.

### Critérios de aceitação

- Acessar `/` exibe a listagem pública de viagens sem redirecionamento para login ou cadastro
- A página é completamente funcional para usuários não autenticados
- O header exibe links de acesso para Login e Cadastro
- Apenas viagens com status `ATIVA` aparecem na listagem

---

## US-02 — Ver sugestões de origem ao interagir com o campo

**Como** usuário,
**quero** que o campo "Origem" exiba sugestões ao ser focado ou ao digitar,
**para que** eu encontre rapidamente origens existentes sem precisar adivinhar a grafia exata.

### Critérios de aceitação

- Ao focar no campo "Origem", uma lista de sugestões de origens é exibida
- As sugestões consideram apenas origens de viagens com status `ATIVA`
- Ao digitar no campo, a lista é filtrada para exibir apenas sugestões que contêm o texto digitado (case-insensitive)
- Clicar em uma sugestão preenche o campo com o valor selecionado e fecha a lista
- Se nenhuma sugestão corresponder ao texto digitado, a lista some ou exibe estado vazio
- O usuário pode ignorar as sugestões e manter o texto digitado manualmente

---

## US-03 — Ver sugestões de destino ao interagir com o campo

**Como** usuário,
**quero** que o campo "Destino" exiba sugestões ao ser focado ou ao digitar,
**para que** eu encontre rapidamente destinos disponíveis.

### Critérios de aceitação

- Ao focar no campo "Destino", uma lista de sugestões de destinos é exibida
- As sugestões consideram apenas destinos de viagens com status `ATIVA`
- Ao digitar no campo, a lista é filtrada para exibir apenas sugestões que contêm o texto digitado (case-insensitive)
- Clicar em uma sugestão preenche o campo e fecha a lista
- O usuário pode ignorar as sugestões e manter o texto digitado manualmente

---

## US-04 — Fechar sugestões ao perder o foco

**Como** usuário,
**quero** que a lista de sugestões feche automaticamente quando eu clicar fora do campo,
**para que** a interface não fique poluída com listas abertas desnecessariamente.

### Critérios de aceitação

- Clicar fora do campo de origem ou destino fecha a lista de sugestões
- Pressionar `Escape` fecha a lista de sugestões sem alterar o valor do campo
- A lista fecha após selecionar uma sugestão

---

## US-05 — Filtrar viagens pelos campos de busca

**Como** usuário,
**quero** aplicar filtros de origem, destino, data, tipo de ônibus e preço,
**para que** eu veja apenas as viagens relevantes para minha necessidade.

### Critérios de aceitação

- Os campos origem e destino aceitam texto livre (digitado manualmente ou via sugestão)
- Ao submeter o formulário de busca, a listagem é atualizada com os resultados filtrados
- Viagens pausadas, suspensas, canceladas ou finalizadas não aparecem em nenhum resultado
- Limpar os filtros restaura a listagem completa de viagens ativas

---

## US-06 — Acessar Login e Cadastro pelo header

**Como** visitante,
**quero** encontrar facilmente os links de Login e Cadastro no header da página,
**para que** eu possa criar uma conta ou entrar quando decidir fazer uma reserva.

### Critérios de aceitação

- O header da página inicial exibe um link/botão para "Login"
- O header da página inicial exibe um link/botão para "Cadastro"
- Ambos os links são acessíveis sem scroll
- Clicar em "Login" navega para `/login`
- Clicar em "Cadastro" navega para `/cadastro`

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Home pública | A rota `/` não exige autenticação em nenhum caso |
| Apenas viagens ATIVAS | Listagem e sugestões de origem/destino consideram somente viagens com `status = 'ATIVA'` |
| Digitação livre | Origem e destino aceitam qualquer texto; sugestões são auxiliares, não obrigatórias |
| Sugestões em tempo real | A filtragem das sugestões ocorre no frontend com base na lista carregada da API |
| Login sob demanda | Autenticação só é exigida ao tentar reservar — nunca ao navegar ou buscar viagens |

---

## Definição de Concluído

- Acessar `/` exibe a listagem pública sem redirecionamento para login
- Sugestões de origem e destino aparecem ao focar nos campos e filtram conforme digitação
- Sugestões se fecham ao clicar fora ou selecionar uma opção
- Digitação manual nos campos de origem e destino continua funcionando normalmente
- Header exibe links funcionais para Login e Cadastro
- Apenas viagens com status `ATIVA` aparecem na listagem e nas sugestões
- Aplicar ou limpar filtros atualiza a listagem corretamente
