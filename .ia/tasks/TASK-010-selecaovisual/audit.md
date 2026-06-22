# Audit — TASK-010-selecaovisual

## Segurança

✓ Nenhum dado sensível exposto (senha, token, chave)
✓ `listarAssentos` sem token — correto, rota pública
✓ Sem rotas administrativas chamadas
✓ Sem webhooks
✓ Sem XSS — renderização via JSX puro (sem `dangerouslySetInnerHTML`)
✓ `encodeURIComponent(viagem.destino)` aplicado na URL externa do picsum

---

## Escopo e Desvio da Spec

✓ Apenas os 4 arquivos definidos na spec foram alterados/criados
✓ Layouts por tipo corretos: CONVENCIONAL/EXECUTIVO/SEMI_LEITO → 2|2, LEITO → 2|1, LEITO_CAMA → 1|1
✓ `RESERVADO` cai no visual `ocupado` via fallback — conforme spec
✓ Sem funcionalidades fora da spec

✗ **`.seletor-contador` não exibe contador de selecionados no componente**

A spec define a classe `.seletor-contador` com responsabilidade de exibir `"X assento(s) selecionado(s)"` dentro de `SeletorAssentos`. A classe CSS existe, mas é aplicada apenas às mensagens de loading e erro (`SeletorAssentos.jsx` linhas 68–69). Nenhum elemento com contagem de selecionados é renderizado dentro do componente. O resumo de selecionados foi deslocado para `DetalhesViagem.jsx` via `detalhe-resumo-card`, fora da responsabilidade do componente.

---

## Contratos de API

✓ `listarAssentos` → `GET /viagens/:id/assentos` — path correto
✓ Resposta consumida via `data.assentos` — contrato correto

---

## Regras de Negócio

✓ Seleção/desseleção via `Set` funciona corretamente para assentos LIVRE
✓ OCUPADO, BLOQUEADO e RESERVADO: clique sem efeito
✓ Múltipla seleção permitida
✓ `onSelecaoChange` dispara com array ordenado
✓ Seleção local sem persistência — reserva é task futura

---

## Schema

✓ Nenhuma alteração de banco nesta task — conforme spec
