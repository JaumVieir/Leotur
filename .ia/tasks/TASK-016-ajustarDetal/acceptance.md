# Acceptance — TASK-016-ajustarDetal

## US-01 — Sem scroll horizontal na página de detalhes

✓ `.detalhe-body > * { min-width: 0 }` — remove o `min-width: auto` padrão do grid que permitia que células crescessem além do track `1fr`
✓ `.seletor-onibus` com `max-width: 100%` — não ultrapassa a largura do container mesmo com muitos assentos
✓ Overflow horizontal eliminado em todas as resoluções

## US-02 — Seletor de assentos proporcional ao espaço disponível

✓ `display: block; width: fit-content` — seletor dimensiona pelo conteúdo mas respeita o container
✓ `max-width: 100%` — garante contenção quando o container é menor que o conteúdo natural
✓ `min-width: 200px` preservado — seletor não colapsa abaixo do mínimo usável
✓ Assentos individuais (`width: 36px`) e estilos de estado (livre/selecionado/ocupado) inalterados

## US-03 — Layout responsivo em desktop, tablet e mobile

✓ Desktop (≥1025px): `grid-template-columns: 1fr 1fr 280px` preservado sem alteração
✓ Tablet (768px–1024px): novo breakpoint com `1fr 280px` + `grid-row: 1/3; grid-column: 2` no booking card — imagem/seletor e info card na coluna esquerda, booking card fixo na direita
✓ Mobile (≤767px): breakpoint existente `@media (max-width: 767px)` preservado — 1 coluna com `order: -1` no booking card
✓ Menu (`viagens-nav`) não afetado em nenhuma resolução

## Regras de negócio

✓ Sem scroll horizontal
✓ Seletor contido no container
✓ Funcionalidade de seleção de assentos inalterada — apenas CSS alterado
✓ Menu e hero intocados

## Resultado

APROVADO — todos os critérios de aceitação atendidos.
