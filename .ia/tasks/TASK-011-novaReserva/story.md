# Story — TASK-011-novaReserva

## US-01 — Acionar reserva estando autenticado

**Como** usuário,
**quero** clicar em "Reservar" na página de detalhes da viagem,
**para que** eu possa iniciar o processo de reserva de assentos.

### Critérios de aceitação

- Se o usuário não estiver autenticado, o clique em "Reservar" redireciona para `/login`
- Após o login, o usuário retorna à página da viagem
- Se o usuário já estiver autenticado, o seletor de assentos é exibido normalmente
- O botão "Reservar" permanece desabilitado para viagens com status diferente de `ATIVA`

---

## US-02 — Confirmar reserva após selecionar assentos

**Como** usuário autenticado,
**quero** confirmar a reserva dos assentos que selecionei,
**para que** esses assentos fiquem garantidos para mim na viagem escolhida.

### Critérios de aceitação

- O botão "Confirmar Reserva" é exibido apenas quando ao menos um assento está selecionado
- O botão exibe a quantidade de assentos selecionados e o valor total
- Ao confirmar, uma requisição autenticada é enviada com a lista de assentos e o id da viagem
- Enquanto a requisição está em andamento, o botão exibe estado de carregamento e fica desabilitado
- Em caso de sucesso, o usuário vê uma mensagem de confirmação e é redirecionado para `/minhas-reservas`
- Em caso de erro, uma mensagem descritiva é exibida sem sair da página

---

## US-03 — Impedir reserva com assento já ocupado

**Como** usuário,
**quero** ser avisado se um dos assentos que selecionei já foi reservado por outra pessoa,
**para que** eu possa escolher outro assento disponível.

### Critérios de aceitação

- Se qualquer assento selecionado não estiver mais `LIVRE` no momento da confirmação, a reserva é rejeitada
- A mensagem de erro indica que um ou mais assentos não estão mais disponíveis
- O seletor de assentos é recarregado para refletir o estado atual dos assentos
- O usuário pode selecionar outros assentos e tentar novamente

---

## US-04 — Impedir reserva em viagem inativa

**Como** sistema,
**quero** rejeitar tentativas de reserva em viagens que não estejam ativas,
**para que** nenhuma reserva seja criada em viagens pausadas, suspensas, finalizadas ou canceladas.

### Critérios de aceitação

- Backend rejeita a requisição se o status da viagem for diferente de `ATIVA`
- Frontend exibe mensagem de erro adequada nesse caso
- O botão "Reservar" na interface já aparece desabilitado para viagens não ativas (defesa em camadas)

---

## US-05 — Listar minhas reservas

**Como** usuário autenticado,
**quero** acessar uma página com todas as minhas reservas,
**para que** eu possa acompanhar o status e os detalhes de cada uma.

### Critérios de aceitação

- A página `/minhas-reservas` é acessível apenas para usuários autenticados
- Usuário não autenticado é redirecionado para `/login`
- A lista exibe todas as reservas do usuário autenticado, ordenadas da mais recente para a mais antiga
- Cada item da lista exibe: origem, destino, data da viagem, status da reserva e valor total
- Caso não haja reservas, uma mensagem informativa é exibida ("Você ainda não possui reservas")
- Estado de carregamento é exibido enquanto os dados são buscados

---

## US-06 — Ver detalhes de uma reserva

**Como** usuário autenticado,
**quero** visualizar os detalhes de uma reserva específica,
**para que** eu saiba exatamente quais assentos reservei e quanto paguei.

### Critérios de aceitação

- Ao clicar em uma reserva da lista, os detalhes são exibidos (expansão ou modal)
- Os detalhes exibem: origem, destino, data, horário, ônibus, assentos reservados (números), total de passageiros, valor total e status da reserva
- O status é exibido com destaque visual (badge colorido):
  - `PENDENTE` → amarelo
  - `PAGA` → verde
  - `CANCELADA` → cinza
  - `ESTORNADA` → vermelho

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Autenticação obrigatória | Criar reserva e listar reservas exigem usuário autenticado |
| Viagem deve estar ATIVA | Backend rejeita reserva se `viagem.status !== 'ATIVA'` |
| Assentos devem estar LIVRES | Todos os assentos enviados devem ter status `LIVRE` no momento da confirmação |
| Exclusividade por viagem | Um assento só pode pertencer a uma reserva por viagem |
| Atomicidade | Criação de reserva, vínculo de assentos e atualização de status ocorrem em uma única transação |
| Isolamento de dados | Usuário só visualiza suas próprias reservas |
| Status inicial | Toda reserva é criada com status `PENDENTE` |
| Status possíveis | `PENDENTE`, `PAGA`, `CANCELADA`, `ESTORNADA` |
| Valor total | Calculado no backend: `preço da viagem × quantidade de assentos` |

---

## Definição de Concluído

- Usuário não autenticado é redirecionado ao clicar em "Reservar"
- Reserva criada com sucesso persiste no banco com status `PENDENTE`
- Assentos confirmados têm status atualizado para `RESERVADO` em `viagem_assentos`
- Dupla reserva do mesmo assento é impedida pelo backend
- Reserva em viagem não ativa é rejeitada pelo backend
- Página "Minhas Reservas" exibe as reservas do usuário com status e detalhes
- Usuário não autenticado não acessa `/minhas-reservas`
- Toda operação exibe feedback adequado de carregamento, sucesso ou erro
