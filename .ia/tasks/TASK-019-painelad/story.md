# Story — TASK-019-painelad

## US-01 — Acessar painel administrativo após login

**Como** administrador,
**quero** ser redirecionado para um painel administrativo exclusivo após o login,
**para que** eu acesse todas as funcionalidades de gestão em um único lugar.

### Critérios de aceitação

- Após login com perfil ADMIN, o sistema redireciona automaticamente para `/admin/painel`
- O painel administrativo exibe cards de acesso rápido para: Viagens, Ônibus e Reservas
- O painel exibe uma saudação com o nome do administrador
- Cada card leva à respectiva página de gestão ao ser clicado

---

## US-02 — Ser bloqueado do painel de usuário comum

**Como** administrador,
**quero** que o painel de usuário comum seja inacessível para mim,
**para que** eu nunca acesse uma interface inadequada ao meu perfil.

### Critérios de aceitação

- Se um ADMIN tentar acessar `/painel` diretamente, é redirecionado para `/admin/painel`
- O redirecionamento acontece imediatamente, sem renderizar o painel de usuário

---

## US-03 — Navegar entre funções administrativas pelo header

**Como** administrador navegando em qualquer página admin,
**quero** ter acesso ao Painel Administrativo e opção de sair pelo header,
**para que** eu possa navegar entre as áreas sem perder contexto.

### Critérios de aceitação

- As páginas administrativas (ViagensLista, OnibusLista, ViagensForm, OnibusForm) possuem nav com logo LEOTUR + link "Painel Admin" + botão "Sair"
- Clicar em "Painel Admin" no nav leva para `/admin/painel`
- Clicar em "Sair" encerra a sessão e redireciona para `/`

---

## US-04 — Ver link correto no nav das páginas públicas quando admin logado

**Como** administrador navegando nas páginas públicas,
**quero** ver "Painel Administrativo" no header em vez de "Meu Painel",
**para que** o link me leve à área correta.

### Critérios de aceitação

- Nas páginas ViagensPublicas e DetalhesViagem, quando o usuário logado tem perfil ADMIN, o nav exibe "Painel Admin" → `/admin/painel`
- Quando o usuário logado tem perfil USER, o comportamento é o mesmo de antes: "Meu Painel" → `/painel`
- O botão "Sair" permanece igual em ambos os perfis

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Separação de perfis | ADMIN nunca acessa `/painel`; USER nunca acessa `/admin/painel` |
| Redirecionamento pós-login | ADMIN → `/admin/painel`; USER → `/painel` |
| Guard de perfil no painel admin | Sem token ou perfil ≠ ADMIN → redireciona para `/login` |
| Guard de perfil no painel user | Sem token → `/login`; perfil ADMIN → `/admin/painel` |
| Nav admin | Logo clicável (vai para `/admin/painel`) + link "Painel Admin" + botão "Sair" |
| Nav público com ADMIN logado | Exibe "Painel Admin" → `/admin/painel` em vez de "Meu Painel" → `/painel` |
| Sem componente compartilhado | Cada página mantém seu nav inline — sem criar `<Navbar>` |

---

## Definição de Concluído

- ADMIN após login vai para `/admin/painel` (não mais para `/admin/viagens`)
- ADMIN que acessar `/painel` é redirecionado para `/admin/painel`
- `/admin/painel` exibe saudação + cards de acesso: Viagens, Ônibus, Reservas
- Páginas admin (4) possuem nav com logo + "Painel Admin" + "Sair"
- Nas páginas públicas, ADMIN logado vê "Painel Admin" no nav apontando para `/admin/painel`
- USER logado continua vendo "Meu Painel" → `/painel` nas páginas públicas
