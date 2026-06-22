# Story — TASK-006-viagens

## US-01 — Cadastrar viagem

**Como** administrador,
**quero** cadastrar uma viagem informando origem, destino, data, horário, preço e ônibus,
**para que** ela fique disponível para reserva pelos usuários.

### Critérios de aceitação

- ADMIN acessa o formulário de cadastro de viagem
- Campos obrigatórios: origem, destino, data, horario, preco, onibus_id
- Apenas ônibus com status ativo aparecem disponíveis para seleção
- Viagem é criada com status ATIVA por padrão
- Ao salvar com sucesso, a viagem aparece na listagem
- Usuário com perfil USER recebe erro 403

---

## US-02 — Listar viagens (admin)

**Como** administrador,
**quero** visualizar todas as viagens cadastradas,
**para que** eu possa acompanhar e gerenciar a oferta de viagens.

### Critérios de aceitação

- ADMIN visualiza lista com todas as viagens (todos os status)
- A listagem exibe: origem, destino, data, horario, preco, nome/identificador do ônibus, status
- Usuário com perfil USER recebe erro 403

---

## US-03 — Editar viagem

**Como** administrador,
**quero** editar os dados de uma viagem existente,
**para que** eu possa corrigir informações cadastradas.

### Critérios de aceitação

- ADMIN acessa o formulário de edição de uma viagem existente
- Todos os campos do cadastro podem ser editados
- Apenas ônibus ativos disponíveis para seleção ao editar
- Ao salvar com sucesso, os dados atualizados aparecem na listagem
- Viagem não encontrada → erro 404
- Usuário com perfil USER recebe erro 403

---

## US-04 — Alterar status da viagem

**Como** administrador,
**quero** alterar o status de uma viagem,
**para que** eu possa controlar sua disponibilidade para reservas.

### Critérios de aceitação

- ADMIN pode alterar o status de uma viagem para qualquer um dos valores permitidos
- Status válidos: ATIVA, PAUSADA, FINALIZADA, SUSPENSA, CANCELADA
- Status inválido → erro 400
- Viagem não encontrada → erro 404
- Sucesso → status atualizado e confirmado na resposta
- Usuário com perfil USER recebe erro 403

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Ônibus ativo | Somente ônibus com `ativo = true` podem ser associados a uma viagem |
| Status padrão | Viagem criada sempre com status ATIVA |
| Status válidos | ATIVA, PAUSADA, FINALIZADA, SUSPENSA, CANCELADA |
| Acesso restrito | Todas as operações exigem perfil ADMIN |
| Campos obrigatórios | origem, destino, data, horario, preco, onibus_id |

---

## Definição de Concluído

- ADMIN consegue cadastrar, listar, editar e alterar status de viagens
- Apenas ônibus ativos disponíveis ao criar/editar viagem
- Usuários com perfil USER bloqueados em todas as rotas
- Dados persistem corretamente no banco
