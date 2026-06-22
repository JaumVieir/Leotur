# Acceptance — TASK-015-addlogo

## US-01 — Logo no menu de navegação público

✓ Logo importada e renderizada no nav de ViagensPublicas, DetalhesViagem e MinhasReservas
✓ `<span>` substituído por `<Link to="/">` — logo clicável redireciona para `/`
✓ `.nav-logo` com `height: 36px; width: auto` — imagem proporcional, sem distorção
✓ Botões de ação do nav (Cadastro, Entrar, Ver viagens) não alterados
✓ `.viagens-nav` mantém `display: flex; align-items: center` — logo alinha corretamente ao menu existente

## US-02 — Logo no painel lateral do Login

✓ `<h1>LeoTur</h1>` substituído por `<img className="auth-logo">` em Login.jsx
✓ `.auth-logo` com `max-width: 200px; height: auto` — imagem proporcional
✓ Tagline `<p>` e decoração `auth-brand-deco` preservados abaixo da logo
✓ Formulário de login no lado direito inalterado em lógica e layout
✓ `.auth-panel-brand` já possui `display: none` em `@media (max-width: 991px)` — logo não interfere em mobile

## US-03 — Logo no painel lateral do Cadastro

✓ Mesma substituição aplicada em Cadastro.jsx
✓ Tagline e deco preservados
✓ Formulário de cadastro inalterado
✓ Comportamento responsivo preservado

## Regras de negócio

✓ Arquivo `frontend/src/assets/images/Login.png` usado — sem dependência externa
✓ Logo no nav envolvida por `<Link to="/">` — clicável
✓ Nenhuma lógica de Login, Cadastro ou navegação alterada
✓ Sem componente Navbar compartilhado criado
✓ Páginas admin não modificadas

## Resultado

APROVADO — todos os critérios de aceitação atendidos.
