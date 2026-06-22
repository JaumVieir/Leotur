# Acceptance — TASK-010-selecaovisual

## US-01 — Mapa visual de assentos

✓ `SeletorAssentos` chama `GET /viagens/:id/assentos` ao montar
✓ Exibe grade de assentos com corredor central
✓ Layout configurado por tipo de ônibus (CONVENCIONAL/EXECUTIVO/SEMI_LEITO → 2|2, LEITO → 2|1, LEITO_CAMA → 1|1)
✓ Cada assento exibe seu número

---

## US-02 — Estados visuais

✓ LIVRE → verde claro, clicável
✓ SELECIONADO → azul com sombra, clicável (para desselecionar)
✓ OCUPADO → vermelho claro, cursor not-allowed
✓ BLOQUEADO → cinza, cursor not-allowed
✓ Legenda com os 4 estados exibida abaixo do mapa

---

## US-03 — Seleção de assento

✓ Clique em LIVRE adiciona ao Set de selecionados → visual muda para SELECIONADO
✓ Múltipla seleção permitida
✓ Contador de assentos selecionados exibido
✓ `onSelecaoChange` callback disparado com array ordenado

---

## US-04 — Desseleção

✓ Clique em assento SELECIONADO remove do Set → volta para LIVRE
✓ Contador atualizado imediatamente

---

## US-05 — Bloqueio de assentos inválidos

✓ Clique em OCUPADO ou BLOQUEADO não tem efeito
✓ Cursor `not-allowed` via CSS

---

## US-06 — Layout responsivo

✓ Assentos com tamanho reduzido em < 480px
✓ Grid do ônibus usa `inline-block` — não força largura total

---

## Integração com DetalhesViagem

✓ Botão "Reservar" (apenas quando ATIVA) revela o seletor substituindo a foto no grid
✓ Botão muda texto para "Alterar seleção" quando seletor visível
✓ Resumo de assentos selecionados + valor total exibido abaixo do mapa
✓ Hero reestruturado: linha única `← Voltar | Origem → Destino | Tipo` sem overflow horizontal
✓ Rota truncada com `text-overflow: ellipsis` em telas pequenas

---

## Aderência à Spec

✓ Componente `SeletorAssentos` com props `viagemId`, `tipoOnibus`, `onSelecaoChange`
✓ `listarAssentos(id)` adicionado em `publicoService.js`
✓ `DetalhesViagem.jsx` integrado com seletor no lugar da foto
✓ CSS separado em `SeletorAssentos.css`
✓ Seleção local — nenhuma persistência (reserva é task futura)
