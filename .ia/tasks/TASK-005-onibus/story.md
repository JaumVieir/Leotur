# Story — TASK-005-onibus

## US-01 — Cadastrar ônibus

**Como** administrador,
**quero** cadastrar um ônibus informando seus dados,
**para que** ele fique disponível para ser associado a viagens.

### Critérios de aceitação

- ADMIN acessa o formulário de cadastro de ônibus
- Os campos obrigatórios são: identificador, placa, marca, modelo, tipo, total de assentos
- O campo `tipo` aceita apenas: CONVENCIONAL, EXECUTIVO, SEMI_LEITO, LEITO, LEITO_CAMA
- A placa deve ser única no sistema
- Ao salvar com sucesso, o ônibus aparece na listagem com status ativo
- Usuário com perfil USER recebe erro 403 ao tentar acessar a rota

---

## US-02 — Listar ônibus cadastrados

**Como** administrador,
**quero** visualizar todos os ônibus cadastrados,
**para que** eu tenha controle da frota disponível.

### Critérios de aceitação

- ADMIN visualiza lista com todos os ônibus (ativos e desativados)
- A listagem exibe: identificador, placa, marca, modelo, tipo, total de assentos, status (ativo/inativo)
- Usuário com perfil USER recebe erro 403 ao tentar acessar a rota

---

## US-03 — Editar ônibus

**Como** administrador,
**quero** editar os dados de um ônibus,
**para que** eu possa corrigir informações cadastradas.

### Critérios de aceitação

- ADMIN acessa o formulário de edição de um ônibus existente
- Todos os campos do cadastro podem ser editados (exceto `id` e `criado_em`)
- Se a nova placa já pertencer a outro ônibus, o sistema rejeita com erro de duplicidade
- Ao salvar com sucesso, os dados atualizados aparecem na listagem
- Usuário com perfil USER recebe erro 403 ao tentar acessar a rota

---

## US-04 — Desativar ônibus

**Como** administrador,
**quero** desativar um ônibus,
**para que** ele deixe de estar disponível para novas viagens sem ser excluído do sistema.

### Critérios de aceitação

- ADMIN pode desativar um ônibus ativo
- Ônibus desativado não aparece nas opções de vínculo ao criar nova viagem
- Ônibus desativado permanece visível na listagem com status "inativo"
- O registro não é excluído do banco (soft delete)
- Usuário com perfil USER recebe erro 403 ao tentar acessar a rota

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Tipos válidos | CONVENCIONAL, EXECUTIVO, SEMI_LEITO, LEITO, LEITO_CAMA |
| Placa única | Não podem existir dois ônibus com a mesma placa |
| Soft delete | Ônibus nunca é excluído fisicamente — apenas desativado (`ativo = false`) |
| Ônibus desativado | Não pode ser vinculado a novas viagens |
| Acesso restrito | Todas as operações exigem perfil ADMIN |

---

## Definição de Concluído

- ADMIN consegue cadastrar, listar, editar e desativar ônibus
- Usuários com perfil USER são bloqueados em todas as rotas de ônibus
- Ônibus desativado não aparece como opção ao criar viagem
- Campos `tipo` e `ativo` existem na tabela `onibus` (migration aplicada)
- Dados persistem corretamente no banco
