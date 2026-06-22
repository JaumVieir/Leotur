# Discovery — TASK-017-RedirecionamentoUser

## Objetivo

Criar um painel pessoal do usuário e redirecionar o login para ele, em vez de ir direto para `/viagens`. O painel serve como hub de navegação para as áreas privadas do usuário.

---

## Estado Atual

| Ponto | Estado atual |
|---|---|
| Redirecionamento pós-login | `navigate('/viagens')` em `Login.jsx:20` — vai para listagem pública |
| Painel do usuário | Não existe |
| Minhas Reservas | Existe em `/minhas-reservas` (`MinhasReservas.jsx`) com auth guard |
| Meus dados | Não existe — nenhum endpoint de perfil no backend |
| Histórico | Não existe como página separada |
| Minhas viagens | Não existe como página separada — pode ser link para `/viagens` |
| Acesso às páginas pessoais | Não há nenhum link no site para `/minhas-reservas` — usuário precisa digitar a URL |
| Nav de `MinhasReservas` | Só tem "Ver viagens" — sem link de volta para painel |
| Dados do usuário disponíveis | `localStorage.getItem('usuario')` → `{ id, nome, email, perfil }` (salvo no login) |

---

## Módulos Impactados

### Frontend — Novos arquivos

| Arquivo | O que é |
|---|---|
| `frontend/src/pages/Painel.jsx` | Nova página do painel pessoal do usuário |

### Frontend — Arquivos alterados

| Arquivo | O que muda |
|---|---|
| `frontend/src/pages/Login.jsx` | `navigate('/viagens')` → `navigate('/painel')` após login bem-sucedido |
| `frontend/src/App.jsx` | Adicionar rota `/painel` → `<Painel />` |
| `frontend/src/pages/MinhasReservas.jsx` | Adicionar link de volta ao painel no nav |
| `frontend/src/index.css` | Estilos do painel |

### Backend

Nenhuma alteração. Os dados do usuário (`nome`, `email`) já estão disponíveis em `localStorage` a partir do login.

---

## Itens do Painel (conforme task.md)

| Item | Destino | Status |
|---|---|---|
| Minhas viagens | Link para `/viagens` (listagem pública) ou possível futuro filtro | A definir na Story |
| Meus dados | Exibição dos dados do `usuario` do localStorage (`nome`, `email`) | A definir na Story — sem endpoint de edição |
| Minhas reservas | Link para `/minhas-reservas` (já existe) | Implementado |
| Histórico | A definir na Story — pode ser alias de Minhas Reservas ou view filtrada | A definir |
| Sair | Limpar `localStorage` e redirecionar para `/` | Simples |

---

## Riscos

| Risco | Descrição |
|---|---|
| **"Meus dados" sem endpoint** | Não existe `GET /auth/me` nem endpoint de perfil no backend. Se "Meus dados" for apenas exibição, os dados do `localStorage` bastam. Se for edição, precisaria de nova rota no backend — fora do escopo desta task. |
| **"Histórico" ambíguo** | A task não diferencia "Minhas reservas" de "Histórico". Podem ser a mesma coisa ou ter filtros diferentes (ex.: reservas ativas vs. passadas). A Story deve definir. |
| **"Minhas viagens" ambíguo** | Pode ser um link para a listagem pública `/viagens` ou uma futura página de viagens do usuário. Definir na Story. |
| **Admin pós-login** | Usuário com `perfil === 'ADMIN'` também passa pelo login e iria para `/painel`. Verificar se admin deve ir para `/painel` ou para `/admin/viagens`. |
| **Usuário logado no nav público** | O nav de `ViagensPublicas` e `DetalhesViagem` tem "Cadastro" e "Entrar" fixos — não detecta se usuário já está logado. Fora do escopo desta task, mas pode ser confuso. |

---

## Fora do Escopo

- Edição de dados do usuário (requer endpoint inexistente)
- Alteração do nav público para detectar usuário logado
- Páginas de "Minhas viagens" e "Histórico" com dados novos do backend
- Notificações ou badges de reservas pendentes
