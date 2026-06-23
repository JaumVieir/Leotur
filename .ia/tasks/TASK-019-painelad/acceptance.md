# Acceptance — TASK-019-painelad

## US-01 — ADMIN redirecionado para painel exclusivo após login

✓ Login.jsx redireciona ADMIN para /admin/painel (era /admin/viagens)
✓ PainelAdmin.jsx exibe saudação com nome do administrador
✓ Cards de acesso: Viagens (/admin/viagens) e Ônibus (/admin/onibus)
✓ Rota /admin/painel registrada em App.jsx

## US-02 — ADMIN bloqueado do painel de usuário comum

✓ Painel.jsx verifica u.perfil === 'ADMIN' no useEffect e redireciona para /admin/painel
✓ Redirecionamento ocorre antes de renderizar qualquer conteúdo do painel de usuário

## US-03 — Nav nas páginas admin

✓ ViagensLista, OnibusLista, ViagensForm, OnibusForm — todas com nav: logo LEOTUR + badge "Admin" + "Painel Admin" + "Sair"
✓ Logo clicável leva para /admin/painel
✓ handleSair presente em todas as 4 páginas — remove token + usuario + navega para /

## US-04 — Nav público diferencia perfil

✓ ViagensPublicas, DetalhesViagem, MinhasReservas — quando usuarioNav.perfil === 'ADMIN', exibe "Painel Admin" → /admin/painel
✓ Quando perfil USER, mantém "Meu Painel" → /painel
✓ Botão "Sair" igual em ambos os perfis

## Spec

✓ .nav-admin-badge adicionado ao CSS
✓ Sem alterações de backend
✓ Sem novos endpoints ou schema

## Responsividade

✓ Nav em telas ≤ 480 px: `.nav-brand-text` e `.nav-admin-badge` ocultos — apenas logo + botões de ação visíveis, sem overflow
✓ `.admin-page` em ≤ 767 px: padding reduzido para 1.25rem 1rem 2rem
✓ `.admin-header` em ≤ 767 px: flex-wrap aplicado — botão "Nova Viagem" quebra linha em vez de sobrepor o título
✓ `.admin-form-card` em ≤ 767 px: max-width 100%, botões de ação em coluna (largura total)
✓ `.painel-page` e `.painel-saudacao` com tamanhos reduzidos em ≤ 767 px
✓ Tabelas (ViagensLista, OnibusLista) em ≤ 640 px: card-view — `<thead>` oculto, cada `<tr>` vira cartão com labels via `data-label`; verificado em viewport 375 × 812 px
✓ Desktop (1280 px): tabelas mantêm layout original com todas as colunas — sem regressão

## Resultado

APROVADO — todos os critérios de aceitação atendidos, incluindo responsividade mobile.
