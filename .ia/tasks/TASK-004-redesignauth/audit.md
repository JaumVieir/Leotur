# Audit — TASK-004 Redesign Auth

**Resultado:** APROVADO com 1 observação menor

---

## Segurança

✓ Nenhum dado sensível hardcoded (sem JWT_SECRET, senha ou chave no CSS ou JSX)
✓ localStorage para token — padrão inalterado da TASK-003, não introduzido nesta task
✓ Nenhuma rota nova criada — verificação de autenticação/permissão não aplicável
✓ Atributo `required` em todos os inputs preservado — validação de entrada intacta
✓ Sem webhooks — não aplicável

---

## Escopo

✓ Apenas 3 arquivos alterados: `index.css`, `Login.jsx`, `Cadastro.jsx`
✓ `App.jsx`, `main.jsx`, `services/auth.js` — não tocados
✓ Nenhuma nova dependência instalada
✓ Nenhum novo componente ou arquivo criado

---

## Variáveis CSS

✓ Todos os 8 tokens definidos com valores exatos da spec

---

## Tipografia

✓ Logo/título painel: `2.5rem / 800`
✓ Tagline painel: `1rem / 400`
✓ Título formulário: `1.5rem / 700`
✓ Labels: `0.875rem / 500`
✓ Link alternativo: `0.9rem`

✗ **Placeholder / texto auxiliar** — spec define `0.85rem / 400`; não há regra `::placeholder` e `.auth-input` aplica `font-size: 0.95rem`. O placeholder do campo CPF herda `0.95rem` em vez de `0.85rem`.
- Impacto: visual mínimo, apenas 1 campo com placeholder visível
- Severidade: baixa — não bloqueia entrega

---

## Classes CSS

✓ Todas as 7 classes da spec implementadas: `.auth-wrapper`, `.auth-panel-brand`, `.auth-panel-form`, `.auth-form-inner`, `.auth-input`, `.auth-btn`, `.auth-error`

---

## Layout e Breakpoints

✓ Desktop ≥ 992px: dois painéis 45%/55%, `min-height: 100vh`
✓ Mobile/tablet `< 992px`: painel de marca oculto, card centralizado em gradiente

---

## Estados de UI

✓ Carregando: botão `disabled` + `opacity: 0.6` + texto alternativo
✓ Erro: `.auth-error` vermelho suave, acima do botão, sem quebrar layout
✓ Foco: `border-color: var(--auth-primary)` + `box-shadow` sutil
✓ Hover botão: `--auth-primary-dark` com `transition: 0.2s`

---

## Lógica de autenticação

✓ `useState`, `handleSubmit`, `handleChange`, chamadas ao serviço, `localStorage`, `navigate`, `required` — idênticos à TASK-003

---

## Contratos da API e regras de negócio

✓ `services/auth.js` não alterado — nenhum contrato modificado
✓ Nenhuma regra de negócio implementada, removida ou alterada
