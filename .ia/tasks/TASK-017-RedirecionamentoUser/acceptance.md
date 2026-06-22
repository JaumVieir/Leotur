# Acceptance — TASK-017-RedirecionamentoUser

## US-01 — Redirecionamento pós-login por perfil

✓ `Login.jsx`: `navigate(data.usuario?.perfil === 'ADMIN' ? '/admin/viagens' : '/painel')` — USER vai para `/painel`, ADMIN vai para `/admin/viagens`
✓ `/viagens` continua acessível pelo nav público

## US-02 — Painel pessoal

✓ Auth guard em `useEffect`: sem token → `navigate('/login')`
✓ Saudação: `Olá, {usuario.nome} 👋` com nome lido do `localStorage`
✓ 4 cards renderizados: Buscar viagens, Minhas reservas, Meus dados, Sair
✓ Nav com logo + "LEOTUR" + link "Ver viagens" — padrão consistente com demais páginas
✓ Rota `/painel` registrada em `App.jsx`

## US-03 — Navegar para Minhas Reservas

✓ Card "Minhas reservas" → `<Link to="/minhas-reservas">`
✓ `MinhasReservas.jsx`: link "Meu painel" (`viagens-nav-btn-outline`) adicionado ao nav antes de "Ver viagens"

## US-04 — Ver meus dados

✓ Card "Meus dados" togglável — clique alterna `mostrarDados`
✓ Quando expandido: exibe `usuario.nome` e `usuario.email` do `localStorage`
✓ Sem formulário de edição — apenas leitura

## US-05 — Sair

✓ `handleSair`: `removeItem('token')`, `removeItem('usuario')`, `navigate('/')`
✓ Após logout, tentar acessar `/painel` redireciona para `/login` (auth guard sem token)

## Regras de negócio

✓ Redirecionamento por perfil: USER → `/painel`, ADMIN → `/admin/viagens`
✓ `/painel` sem token redireciona para `/login`
✓ Dados do usuário lidos de `localStorage` sem chamada à API
✓ "Meus dados" apenas leitura — sem edição
✓ Histórico não criado como página separada — Minhas Reservas cobre o caso
✓ "Buscar viagens" → `/viagens` (listagem pública)
✓ Logout limpa `localStorage` e redireciona para `/`
✓ `/viagens` e demais páginas públicas intocadas

## Resultado

APROVADO — todos os critérios de aceitação atendidos.
