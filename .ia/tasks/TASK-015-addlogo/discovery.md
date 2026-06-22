# Discovery — TASK-015-addlogo

## Objetivo

Incluir a logo da Leotur Turismo no menu de navegação público e nos painéis laterais das telas de Login e Cadastro, substituindo o texto "LeoTur" atualmente exibido nesses pontos.

---

## Estado Atual

| Ponto | Estado atual |
|---|---|
| Nav — ViagensPublicas | `<span className="viagens-nav-brand">LeoTur</span>` — texto simples, não clicável |
| Nav — DetalhesViagem | `<span className="viagens-nav-brand">LeoTur</span>` — texto simples |
| Nav — MinhasReservas | `<span className="viagens-nav-brand">LeoTur</span>` — texto simples |
| Painel lateral — Login | `<h1>LeoTur</h1>` + `<p>` + `auth-brand-deco` (spans decorativos) dentro de `.auth-panel-brand` |
| Painel lateral — Cadastro | Idêntico ao Login |
| Arquivo de logo | `frontend/src/assets/images/Login.png` — já existe no projeto |
| Páginas admin | Nenhum elemento de marca visível nos componentes admin — fora do escopo |

---

## Módulos Impactados

### Frontend — Componentes

| Arquivo | O que muda |
|---|---|
| `frontend/src/pages/ViagensPublicas.jsx` | `viagens-nav-brand`: trocar `<span>` texto por `<Link to="/">` com `<img>` da logo |
| `frontend/src/pages/DetalhesViagem.jsx` | Mesmo padrão de nav |
| `frontend/src/pages/MinhasReservas.jsx` | Mesmo padrão de nav |
| `frontend/src/pages/Login.jsx` | Painel `.auth-panel-brand`: inserir `<img>` da logo, manter ou remover `<h1>` e deco conforme decisão visual |
| `frontend/src/pages/Cadastro.jsx` | Idêntico ao Login |

### Frontend — Estilos

| Arquivo | O que muda |
|---|---|
| `frontend/src/index.css` | Possível ajuste em `.viagens-nav-brand` (sizing da imagem no nav) e `.auth-panel-brand` (sizing/posicionamento da logo no painel) |

### Assets

| Arquivo | Status |
|---|---|
| `frontend/src/assets/images/Login.png` | Já existe — será importado nos componentes |

---

## Não impactado

- Backend — nenhuma alteração necessária
- Banco de dados — sem mudanças
- Serviços (`services/`) — sem mudanças
- Páginas admin — o painel admin não possui elemento de marca "LeoTur" nos componentes JSX; fora do escopo conforme task.md
- Lógica de autenticação e navegação — task.md define explicitamente que o funcionamento não deve ser alterado

---

## Dependências

- Arquivo de logo `Login.png` já disponível — nenhuma dependência externa
- Sem instalação de pacotes

---

## Riscos

| Risco | Descrição |
|---|---|
| **Elemento não-clicável no nav** | O `viagens-nav-brand` atual é um `<span>`. A task pede que ao clicar na logo o usuário vá para a home — precisa ser um `<Link to="/">` |
| **Prop `to="/"` vs `to="/viagens"`** | A rota `/` e `/viagens` renderizam o mesmo componente. Usar `/` é o mais semântico para "home" |
| **Responsividade no auth panel** | `.auth-panel-brand` ocupa o lado esquerdo em desktop mas some ou se adapta em mobile — logo deve ter tamanho adequado para não transbordar em telas menores |
| **Proporção da imagem desconhecida** | `Login.png` ainda não foi visualizado. Pode ser necessário ajuste de `max-width`/`max-height` no CSS para não distorcer |
| **`h1` "LeoTur" no auth panel** | O `<h1>` e o `<p>` de tagline podem ser mantidos abaixo da logo ou removidos — decisão a ser tomada na Story |
| **Consistência entre 3 páginas com nav** | ViagensPublicas, DetalhesViagem e MinhasReservas têm o nav inline (sem componente compartilhado) — a mesma mudança precisa ser replicada nas três |

---

## Fora do Escopo

- Criar componente `<Navbar>` compartilhado (refatoração)
- Alterar identidade visual além da logo (cores, fontes, layout)
- Adicionar logo em páginas admin
- Upload ou substituição do arquivo de logo
