# Discovery — TASK-019-painelad

## Objetivo

Criar um painel exclusivo para administradores (`PainelAdmin`), garantindo que:
- ADMIN nunca acesse o painel de usuário comum (`/painel`)
- ADMIN tenha uma landing page unificada com acesso a todas as funções administrativas
- O nav nas páginas públicas exiba "Painel Administrativo" quando o usuário logado for ADMIN

---

## Estado Atual

| Item | Situação |
|---|---|
| `Login.jsx` | ADMIN → `/admin/viagens` (não existe painel admin) |
| `/painel` | Auth guard verifica apenas token — ADMIN pode acessar o painel de usuário navegando diretamente |
| Admin pages | Usam layout `admin-page` sem nav bar com logo/links de retorno |
| Nav público (TASK-018) | Quando logado: "Meu Painel" + "Sair" — sem distinção de perfil |

---

## Módulos Impactados

### Frontend (único impacto)

| Arquivo | Tipo | Motivo |
|---|---|---|
| `frontend/src/pages/admin/PainelAdmin.jsx` | **Novo** | Painel exclusivo do admin |
| `frontend/src/App.jsx` | Alterar | Adicionar rota `/admin/painel` |
| `frontend/src/pages/Login.jsx` | Alterar | Redirecionar ADMIN → `/admin/painel` |
| `frontend/src/pages/Painel.jsx` | Alterar | Bloquear acesso de ADMIN (redirecionar para `/admin/painel`) |
| `frontend/src/pages/ViagensPublicas.jsx` | Alterar | Nav: ADMIN vê "Painel Administrativo" → `/admin/painel` |
| `frontend/src/pages/DetalhesViagem.jsx` | Alterar | Nav: ADMIN vê "Painel Administrativo" → `/admin/painel` |
| `frontend/src/pages/MinhasReservas.jsx` | Alterar | Nav: ADMIN vê "Painel Administrativo" → `/admin/painel` |
| `frontend/src/pages/admin/ViagensLista.jsx` | Alterar | Adicionar nav com logo + link "Painel Admin" |
| `frontend/src/pages/admin/OnibusLista.jsx` | Alterar | Adicionar nav com logo + link "Painel Admin" |
| `frontend/src/pages/admin/ViagensForm.jsx` | Alterar | Adicionar nav com logo + link "Painel Admin" |
| `frontend/src/pages/admin/OnibusForm.jsx` | Alterar | Adicionar nav com logo + link "Painel Admin" |
| `frontend/src/index.css` | Alterar | Estilos do PainelAdmin (reutilizar classes painel existentes) |

### Backend
Nenhuma alteração — sem novos endpoints, sem mudanças de schema.

---

## Tabelas Impactadas

Nenhuma.

---

## Integrações Impactadas

Nenhuma. A distinção de perfil já existe no `localStorage.usuario.perfil` gravado pelo `authController` no login.

---

## Dependências

- `lucide-react` já instalado (TASK-018) — ícones disponíveis para o PainelAdmin
- Logo `Login.png` já importada nos componentes nav — pode ser reutilizada
- Classes CSS `painel-*` já existem no `index.css` — reutilizáveis no PainelAdmin
- Classes CSS `viagens-nav` já existem — reutilizáveis no nav do PainelAdmin

---

## Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| ADMIN acessar `/painel` diretamente | Médio — vê painel de usuário | Guard de perfil no `Painel.jsx` |
| Nav das páginas públicas não diferencia perfil | Baixo — ADMIN vê "Meu Painel" → `/painel` | Checar `usuarioNav.perfil` para direcionar link |
| Admin pages sem nav de retorno | Baixo — UX ruim | Adicionar nav simples com logo + "Painel Admin" |

---

## Fora do Escopo

- Criação de novos módulos administrativos (Reservas admin, Financeiro, Dashboard) — task futura
- Alterações no backend
- Alterações no layout das páginas admin existentes além do nav

---

## Decisions a Atualizar

- Redirecionamento pós-login: ADMIN → `/admin/painel` (era `/admin/viagens`)
- Nav público: quando perfil ADMIN, link "Painel Admin" → `/admin/painel` (era "Meu Painel" → `/painel`)
