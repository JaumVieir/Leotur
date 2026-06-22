# Story — TASK-001 Estrutura inicial do projeto

## Contexto

Esta task prepara a base técnica do sistema de agendamento de viagens LeoTur. Não entrega funcionalidade de negócio — entrega um projeto executável, organizado e pronto para receber as tasks seguintes.

---

## User Stories

### US-01 — Projeto frontend inicializável

**Como** desenvolvedor,
**quero** uma pasta `frontend/` com React + Vite configurados,
**para que** eu possa iniciar o desenvolvimento das telas sem configurar o ambiente do zero.

**Critérios de aceitação:**

- [ ] Pasta `frontend/` existe na raiz do projeto
- [ ] `npm run dev` sobe o servidor de desenvolvimento sem erros
- [ ] Página inicial renderiza no navegador

---

### US-02 — Projeto backend inicializável

**Como** desenvolvedor,
**quero** uma pasta `backend/` com Node.js + Express configurados,
**para que** eu possa desenvolver as rotas da API sem configurar o ambiente do zero.

**Critérios de aceitação:**

- [ ] Pasta `backend/` existe na raiz do projeto
- [ ] `npm run dev` sobe o servidor sem erros
- [ ] Servidor responde na porta definida no `.env`

---

### US-03 — Variáveis de ambiente documentadas

**Como** desenvolvedor,
**quero** um arquivo `.env.example` no backend,
**para que** eu saiba quais variáveis de ambiente são necessárias para rodar o projeto.

**Critérios de aceitação:**

- [ ] `.env.example` existe dentro de `backend/`
- [ ] Contém ao menos as variáveis: `PORT`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`
- [ ] Não contém valores sensíveis reais

---

### US-04 — Estrutura do banco de dados preparada

**Como** desenvolvedor,
**quero** uma pasta `database/` com um script SQL inicial,
**para que** eu tenha um ponto de partida para as migrations das tasks seguintes.

**Critérios de aceitação:**

- [ ] Pasta `database/` existe na raiz do projeto
- [ ] Contém ao menos um arquivo `init.sql` (pode estar vazio ou com comentário inicial)

---

### US-05 — README com instruções de execução

**Como** desenvolvedor,
**quero** um README na raiz do projeto com os comandos para rodar frontend e backend,
**para que** qualquer pessoa consiga executar o projeto sem precisar adivinhar os comandos.

**Critérios de aceitação:**

- [ ] `README.md` existe na raiz
- [ ] Documenta como instalar dependências do frontend
- [ ] Documenta como instalar dependências do backend
- [ ] Documenta como rodar frontend
- [ ] Documenta como rodar backend
- [ ] Documenta as variáveis de ambiente necessárias

---

## Regras de negócio

- Esta task não implementa nenhuma funcionalidade de negócio
- Nenhuma rota de API deve ser criada além de uma rota de health check opcional (`GET /health`)
- Nenhuma tela além da página inicial padrão do Vite deve ser criada
- Nenhuma conexão real com o banco deve ser estabelecida nesta task

---

## Definição de concluído

A task estará concluída quando:

1. As pastas `frontend/`, `backend/` e `database/` existirem na raiz
2. `frontend/` iniciar com `npm run dev` sem erros
3. `backend/` iniciar com `npm run dev` sem erros
4. `backend/.env.example` existir com as variáveis mínimas documentadas
5. `README.md` existir com instruções de execução
