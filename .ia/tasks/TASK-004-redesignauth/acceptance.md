# Acceptance — TASK-004 Redesign Auth

## US-01 — Visual moderno e tecnológico

✓ Layout dois painéis — painel de marca à esquerda (gradiente escuro), formulário à direita (fundo claro)
✓ Identidade coerente entre Login e Cadastro — mesma estrutura, mesmas classes, mesma paleta
✓ Elemento visual de marca: círculos decorativos via `::before` / `::after` + `.auth-brand-deco`
✓ Hierarquia tipográfica clara: `h1` 2.5rem/800 (marca), `h2` 1.5rem/700 (título form), labels 0.875rem/500
✓ Paleta consistente com variáveis CSS em `:root` — azul primário, fundo escuro, form bg claro

---

## US-02 — Responsividade completa

✓ Mobile / Tablet (< 992px): painel de marca oculto, card branco com border-radius em fundo gradiente
✓ Desktop (≥ 992px): dois painéis lado a lado, altura total viewport
✓ Card mobile com `max-width: 440px` — confortável ao toque sem esticar

---

## US-03 — Formulários agradáveis

✓ Inputs com `border-radius: 10px`, foco com borda azul e `box-shadow` sutil
✓ Espaçamento consistente: `mb-3` entre campos, `mb-4` antes do botão
✓ Botão com `padding: 0.75rem`, `letter-spacing`, sombra e hover mais escuro
✓ Labels com peso 500 e cor `--auth-muted` claramente associadas aos inputs

---

## US-04 — Feedback de erro e carregamento

✓ `.auth-error` com fundo vermelho suave (`#fef2f2`), borda e texto vermelhos — discreto, não quebra layout
✓ Botão com `opacity: 0.6` quando desabilitado — indica indisponibilidade sem mudar cor
✓ Texto do botão alterna: `'Entrar'` / `'Entrando...'` e `'Criar conta'` / `'Cadastrando...'`

---

## US-05 — Lógica de autenticação preservada

✓ `useState` (email, senha, form, erro, carregando) — intactos
✓ `handleSubmit` e `handleChange` — intactos
✓ Chamadas `login()` e `cadastro()` do `services/auth.js` — intactas
✓ `localStorage.setItem` — intacto
✓ `navigate()` — intacto
✓ `required` em todos os inputs — intacto
✓ `{erro && <div>...</div>}` — lógica preservada (classe visual atualizada para `.auth-error`)
✓ `App.jsx`, `main.jsx` e `services/auth.js` — não alterados

---

## Aderência à Spec

✓ Todas as 7 classes CSS da spec implementadas (`.auth-wrapper`, `.auth-panel-brand`, `.auth-panel-form`, `.auth-form-inner`, `.auth-input`, `.auth-btn`, `.auth-error`)
✓ Variáveis CSS definidas em `:root`
✓ Breakpoint `< 992px` implementado como `max-width: 991px`
✓ Nenhuma nova dependência instalada
✓ Nenhum arquivo fora do escopo alterado
