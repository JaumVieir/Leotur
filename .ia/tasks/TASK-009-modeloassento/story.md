# Story — TASK-009-modeloassento

## US-01 — Geração automática de assentos ao criar viagem

**Como** sistema,
**quero** gerar automaticamente os assentos de uma viagem no momento em que ela é criada,
**para que** cada viagem tenha sua própria disponibilidade de assentos desde o início.

### Critérios de aceitação

- Ao criar uma viagem com sucesso, o sistema insere automaticamente registros de assentos numerados de 1 a `total_assentos` do ônibus associado
- Todos os assentos criados com status LIVRE
- A geração ocorre na mesma transação da criação da viagem — se falhar, ambas são revertidas
- A quantidade de assentos gerados corresponde exatamente ao `total_assentos` do ônibus

---

## US-02 — Consultar assentos de uma viagem

**Como** sistema (consumido por TASK-010),
**quero** buscar todos os assentos de uma viagem com seus respectivos status,
**para que** a interface visual possa exibir o mapa de ocupação.

### Critérios de aceitação

- Endpoint retorna lista de assentos da viagem com: numero, status
- Assentos ordenados pelo número (crescente)
- Viagem não encontrada → 404

---

## US-03 — Bloquear assento (admin)

**Como** administrador,
**quero** bloquear um assento de uma viagem,
**para que** ele não possa ser reservado por usuários.

### Critérios de aceitação

- ADMIN pode alterar o status de um assento para BLOQUEADO
- Apenas assentos com status LIVRE podem ser bloqueados
- Assento não encontrado → 404
- Usuário com perfil USER recebe erro 403

---

## US-04 — Desbloquear assento (admin)

**Como** administrador,
**quero** desbloquear um assento previamente bloqueado,
**para que** ele volte a estar disponível para reserva.

### Critérios de aceitação

- ADMIN pode alterar o status de um assento de BLOQUEADO para LIVRE
- Apenas assentos com status BLOQUEADO podem ser desbloqueados
- Assento não encontrado → 404
- Usuário com perfil USER recebe erro 403

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Status válidos | LIVRE, OCUPADO, BLOQUEADO, RESERVADO |
| Status inicial | Todo assento é criado como LIVRE |
| Geração atômica | Criação da viagem e dos assentos na mesma transação |
| Numeração | Assentos numerados de 1 a `total_assentos` do ônibus |
| Bloqueio | Apenas ADMIN — somente assentos LIVRE podem ser bloqueados |
| Desbloqueio | Apenas ADMIN — somente assentos BLOQUEADO podem ser desbloqueados |
| Assentos por viagem | Cada viagem possui registros independentes |

---

## Definição de Concluído

- Assentos gerados automaticamente ao criar viagem
- Endpoint de consulta de assentos por viagem disponível
- Admin consegue bloquear e desbloquear assentos individuais
- Tabela `viagem_assentos` criada e migrada no banco
- `viagensController.js` atualizado com geração transacional
