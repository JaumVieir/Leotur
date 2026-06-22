# Spec — TASK-004 Redesign Auth

## Arquitetura da funcionalidade

Task exclusivamente de frontend. Nenhum agente de backend necessário.

Mudança de layout: o modelo atual (card centralizado em fundo gradiente) será substituído por um **layout dividido em duas colunas** no desktop — painel de marca à esquerda, formulário à direita. Em mobile e tablet, colapsa para coluna única com fundo gradiente.

---

## Paleta de cores

| Token | Valor | Uso |
|---|---|---|
| `--auth-primary` | `#1d4ed8` | Botão, links, foco |
| `--auth-primary-dark` | `#1e40af` | Hover do botão |
| `--auth-bg-dark` | `#0d1b2a` | Fundo do painel esquerdo (início gradiente) |
| `--auth-bg-mid` | `#0f2b4a` | Fundo do painel esquerdo (fim gradiente) |
| `--auth-form-bg` | `#f8fafc` | Fundo da área do formulário |
| `--auth-text` | `#111827` | Texto principal |
| `--auth-muted` | `#6b7280` | Texto secundário e labels |
| `--auth-border` | `#e5e7eb` | Bordas dos inputs |

---

## Layout

### Desktop (≥ 992px) — dois painéis

```
┌─────────────────────┬──────────────────────┐
│                     │                      │
│   PAINEL MARCA      │   PAINEL FORMULÁRIO  │
│   (45% largura)     │   (55% largura)      │
│   fundo gradiente   │   fundo #f8fafc      │
│   escuro            │   centralizado       │
│                     │                      │
│   Logo LeoTur       │   Título da tela     │
│   Tagline           │   Formulário         │
│   Elemento visual   │   Botão              │
│                     │   Link alternativo   │
└─────────────────────┴──────────────────────┘
```

### Mobile / Tablet (< 992px) — coluna única

```
┌──────────────────────┐
│  fundo gradiente     │
│  ┌────────────────┐  │
│  │  Logo LeoTur   │  │
│  │  Formulário    │  │
│  │  Botão         │  │
│  └────────────────┘  │
└──────────────────────┘
```

---

## Tipografia

| Elemento | Tamanho | Peso |
|---|---|---|
| Logo/Título painel | `2.5rem` | `800` |
| Tagline painel | `1rem` | `400` |
| Título do formulário | `1.5rem` | `700` |
| Labels dos campos | `0.875rem` | `500` |
| Placeholder / texto auxiliar | `0.85rem` | `400` |
| Link alternativo | `0.9rem` | `400` |

---

## Estrutura CSS — classes novas/alteradas

| Classe | Descrição |
|---|---|
| `.auth-wrapper` | Container flex full-height substituindo `.auth-container` |
| `.auth-panel-brand` | Painel esquerdo com gradiente e conteúdo de marca |
| `.auth-panel-form` | Painel direito com fundo claro e formulário centralizado |
| `.auth-form-inner` | Área interna do formulário (max-width 400px) |
| `.auth-input` | Refinado: border-radius 10px, padding maior, transição |
| `.auth-btn` | Refinado: padding maior, letter-spacing, sombra suave |
| `.auth-error` | Alerta de erro inline, estilo discreto mas claro |

---

## Arquivos a alterar

| Arquivo | Ação |
|---|---|
| `frontend/src/index.css` | Reescrever seção auth com novas classes e breakpoints |
| `frontend/src/pages/Login.jsx` | Atualizar JSX com nova estrutura de layout |
| `frontend/src/pages/Cadastro.jsx` | Atualizar JSX com nova estrutura de layout |

---

## O que NÃO pode ser alterado em Login.jsx e Cadastro.jsx

- `useState` (email, senha, form, erro, carregando)
- `handleSubmit` e `handleChange`
- Chamadas ao serviço: `login()` e `cadastro()`
- `localStorage.setItem`
- `navigate()`
- `required` nos inputs
- Lógica de exibição de erro (`{erro && ...}`)

---

## Responsividade

| Breakpoint | Comportamento |
|---|---|
| `< 992px` | Ocultar painel de marca; exibir card centralizado em fundo gradiente |
| `≥ 992px` | Layout dois painéis lado a lado, altura total da viewport |

---

## Estados de UI

| Estado | Comportamento esperado |
|---|---|
| Carregando | Botão desabilitado + texto alternativo + leve opacidade |
| Erro | Bloco de erro acima do botão, cor vermelha suave, sem quebrar layout |
| Foco no input | Borda azul `--auth-primary` + sombra sutil `box-shadow` |
| Hover no botão | `--auth-primary-dark` com transição 0.2s |

---

## Impacto no backend

Nenhum.

---

## Restrições da implementação

- Não alterar lógica de autenticação
- Não alterar `services/auth.js`
- Não criar novos componentes além dos já existentes
- Não instalar novas dependências
- Não alterar `App.jsx`, `main.jsx` ou rotas
