# Story — TASK-002 Banco Inicial

## Contexto

Esta task estabelece a fundação de dados do sistema LeoTur. Cria a conexão real entre o backend e o PostgreSQL e define as tabelas base sobre as quais todas as funcionalidades de negócio serão construídas nas tasks seguintes.

---

## User Stories

### US-01 — Conexão backend com o banco de dados

**Como** desenvolvedor,
**quero** que o backend conecte ao PostgreSQL usando as variáveis de ambiente,
**para que** as rotas futuras possam realizar queries sem configurar conexão do zero.

**Critérios de aceitação:**

- [ ] Existe um módulo de conexão com o banco em `backend/src/`
- [ ] A conexão usa as variáveis `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` do `.env`
- [ ] Se o banco não estiver disponível, o servidor loga o erro e não sobe silenciosamente
- [ ] A conexão não é aberta diretamente nos arquivos de rota

---

### US-02 — Tabela de usuários

**Como** sistema,
**quero** uma tabela `usuarios` no banco de dados,
**para que** seja possível cadastrar e autenticar usuários com perfis USER e ADMIN nas tasks seguintes.

**Critérios de aceitação:**

- [ ] Tabela `usuarios` existe no banco
- [ ] Possui campos: `id`, `nome`, `email`, `senha`, `perfil`, `criado_em`
- [ ] `email` é único
- [ ] `perfil` aceita apenas os valores `USER` e `ADMIN`
- [ ] `senha` é do tipo texto (armazenará hash bcrypt)
- [ ] `id` é chave primária auto-incrementada

---

### US-03 — Tabela de ônibus

**Como** sistema,
**quero** uma tabela `onibus` no banco de dados,
**para que** o administrador possa associar um ônibus a cada viagem nas tasks seguintes.

**Critérios de aceitação:**

- [ ] Tabela `onibus` existe no banco
- [ ] Possui campos: `id`, `identificador`, `total_assentos`, `criado_em`
- [ ] `id` é chave primária auto-incrementada
- [ ] `total_assentos` é inteiro positivo

---

### US-04 — Tabela de viagens

**Como** sistema,
**quero** uma tabela `viagens` no banco de dados,
**para que** o administrador possa cadastrar viagens e o usuário possa consultá-las nas tasks seguintes.

**Critérios de aceitação:**

- [ ] Tabela `viagens` existe no banco
- [ ] Possui campos: `id`, `onibus_id`, `origem`, `destino`, `data`, `horario`, `preco`, `status`, `criado_em`
- [ ] `onibus_id` é foreign key referenciando `onibus.id`
- [ ] `status` aceita apenas os valores `ATIVA`, `PAUSADA`, `FINALIZADA`, `SUSPENSA`, `CANCELADA`
- [ ] `preco` é numérico com precisão decimal
- [ ] `id` é chave primária auto-incrementada

---

### US-05 — Script SQL executável

**Como** desenvolvedor,
**quero** um script SQL que crie todas as tabelas base do zero,
**para que** qualquer pessoa possa recriar o banco local executando um único arquivo.

**Critérios de aceitação:**

- [ ] Existe um script SQL em `database/`
- [ ] O script cria as tabelas `usuarios`, `onibus` e `viagens` na ordem correta (respeitando FKs)
- [ ] O script usa `CREATE TABLE IF NOT EXISTS`
- [ ] O script pode ser executado múltiplas vezes sem erros

---

## Regras de negócio

- Perfis válidos: `USER` e `ADMIN`
- Status de viagem válidos: `ATIVA`, `PAUSADA`, `FINALIZADA`, `SUSPENSA`, `CANCELADA`
- Um assento só pode pertencer a uma reserva por viagem (constraint será aplicada em task futura)
- Nenhuma regra de negócio complexa (triggers, procedures) nesta task

---

## Definição de concluído

A task estará concluída quando:

1. O backend conectar ao PostgreSQL sem erros
2. As tabelas `usuarios`, `onibus` e `viagens` existirem no banco
3. Os relacionamentos entre tabelas estiverem criados (`viagens.onibus_id → onibus.id`)
4. O script SQL em `database/` recriar toda a estrutura do zero
