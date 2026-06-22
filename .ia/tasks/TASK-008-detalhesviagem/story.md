# Story — TASK-008-detalhesviagem

## US-01 — Visualizar detalhes de uma viagem

**Como** visitante (sem login),
**quero** acessar a página de detalhes de uma viagem,
**para que** eu possa ver todas as informações antes de decidir reservar.

### Critérios de aceitação

- Visitante acessa `/viagens/:id` sem precisar fazer login
- A página exibe: origem, destino, data, horário, preço, tipo do ônibus, total de assentos, assentos disponíveis, status
- Se a viagem não existir, exibe página de erro amigável (não quebra a aplicação)

---

## US-02 — Botão "Reservar"

**Como** visitante,
**quero** ver o botão "Reservar" na página de detalhes,
**para que** eu possa iniciar o processo de reserva quando a viagem estiver disponível.

### Critérios de aceitação

- Botão "Reservar" é sempre exibido na página
- Se o status da viagem for ATIVA: botão habilitado
- Se o status for PAUSADA, SUSPENSA, CANCELADA ou FINALIZADA: botão desabilitado com mensagem explicativa
- Clicar no botão habilitado navega para o fluxo de seleção de assentos (rota futura)

---

## US-03 — Página de erro para viagem inexistente

**Como** visitante,
**quero** ver uma mensagem clara quando uma viagem não for encontrada,
**para que** eu entenda o que aconteceu e possa voltar à listagem.

### Critérios de aceitação

- Acessar `/viagens/99999` (ID inexistente) exibe mensagem de erro amigável
- A página oferece link ou botão para voltar à listagem de viagens
- Não exibe stack trace ou mensagem técnica

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Sem autenticação | Rota pública — nenhum token exigido |
| Viagem não encontrada | 404 no backend → página de erro amigável no frontend |
| Botão habilitado | Apenas quando status = ATIVA |
| Botão desabilitado | Status PAUSADA, SUSPENSA, CANCELADA ou FINALIZADA |
| Assentos disponíveis | `total_assentos` do ônibus (aproximação até reservas existirem) |

---

## Definição de Concluído

- Visitante acessa `/viagens/:id` sem login e vê dados completos da viagem
- Botão "Reservar" habilitado apenas para viagens ATIVAS
- Viagem inexistente exibe página de erro com link para voltar
- Layout responsivo
