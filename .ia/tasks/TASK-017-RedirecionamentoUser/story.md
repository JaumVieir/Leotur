# Story — TASK-017-RedirecionamentoUser

## US-01 — Ser redirecionado para o painel após o login

**Como** usuário,
**quero** ser enviado para meu painel pessoal após fazer login,
**para que** eu acesse minhas áreas privadas diretamente, sem precisar digitar URLs manualmente.

### Critérios de aceitação

- Após login bem-sucedido, o usuário é redirecionado para `/painel`
- Administradores continuam sendo redirecionados para `/admin/viagens` após login
- A página `/viagens` permanece acessível pelo menu público normalmente

---

## US-02 — Ver meu painel pessoal

**Como** usuário autenticado,
**quero** ver uma página de painel com meu nome e atalhos para minhas áreas,
**para que** eu saiba onde estou e consiga navegar facilmente pelo sistema.

### Critérios de aceitação

- O painel exibe uma saudação com o nome do usuário (lido do `localStorage`)
- O painel exibe cards de navegação para: Buscar viagens, Minhas reservas, Meus dados, Sair
- O painel tem o logo e nome LeoTur no topo
- Se o usuário não estiver autenticado e tentar acessar `/painel`, é redirecionado para `/login`

---

## US-03 — Navegar para minhas reservas pelo painel

**Como** usuário autenticado,
**quero** acessar minhas reservas a partir do painel,
**para que** eu não precise lembrar a URL.

### Critérios de aceitação

- O card "Minhas reservas" no painel leva para `/minhas-reservas`
- A página Minhas Reservas exibe um link de volta para o painel

---

## US-04 — Ver meus dados no painel

**Como** usuário autenticado,
**quero** ver meus dados cadastrais no painel,
**para que** eu saiba com qual conta estou logado.

### Critérios de aceitação

- O card "Meus dados" exibe nome e e-mail do usuário (lidos do `localStorage`)
- Não há edição de dados nesta task — apenas visualização
- Os dados exibidos são os mesmos salvos no momento do login

---

## US-05 — Sair da conta pelo painel

**Como** usuário autenticado,
**quero** encerrar minha sessão pelo painel,
**para que** minha conta fique protegida ao terminar o uso.

### Critérios de aceitação

- O botão "Sair" no painel limpa `token` e `usuario` do `localStorage`
- Após sair, o usuário é redirecionado para `/`
- Após sair, tentar acessar `/painel` redireciona para `/login`

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Redirecionamento pós-login por perfil | `USER` → `/painel`; `ADMIN` → `/admin/viagens` |
| Autenticação do painel | Sem token → redirecionar para `/login` |
| Dados do usuário | Lidos de `localStorage.getItem('usuario')` — sem chamada à API |
| "Meus dados" apenas leitura | Sem formulário de edição nesta task |
| "Histórico" não separado | Histórico = Minhas Reservas — sem página adicional |
| "Minhas viagens" = busca pública | Card "Buscar viagens" leva para `/viagens` |
| Logout | Remove `token` e `usuario` do `localStorage` e redireciona para `/` |
| Página pública de viagens intocada | `/viagens` permanece acessível sem login |

---

## Definição de Concluído

- Login de USER redireciona para `/painel`
- Login de ADMIN redireciona para `/admin/viagens`
- `/painel` exibe saudação com nome do usuário
- Cards de navegação funcionando: Buscar viagens, Minhas reservas, Meus dados, Sair
- "Meus dados" exibe nome e e-mail
- "Sair" limpa localStorage e redireciona para `/`
- `/painel` sem token redireciona para `/login`
- MinhasReservas tem link de volta ao painel
