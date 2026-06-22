# Acceptance — TASK-013-UXRefinamento

## US-01 — Ordenação automática por proximidade

✓ `ORDER BY v.data ASC, v.horario ASC` fixo em `publicoController.js` — sem ordenação dinâmica
✓ Constante `ORDENS_VALIDAS` removida — não existe mais no código
✓ Parâmetro `ordem` removido do destructuring de `req.query` — backend ignora mesmo que enviado
✓ Ordenação aplicada em todos os casos: carga inicial, busca com filtros e limpeza (`buscarComFiltros` sempre chama o mesmo endpoint)

---

## US-02 — Formulário com filtros simplificados

✓ `FORM_VAZIO` contém apenas `{ origem, destino, data_de }`
✓ Constante `TIPOS` removida do frontend
✓ Campo tipo de ônibus (select) removido do JSX
✓ Campo preço mínimo (input number) removido do JSX
✓ Campo preço máximo (input number) removido do JSX
✓ Campo ordenar por (select) removido do JSX
✓ Backend: `preco_min`, `preco_max`, `tipo` removidos das conditions — não são mais processados
✓ Filtros restantes (origem ILIKE, destino ILIKE, data >=) continuam funcionando corretamente
✓ Botão "Limpar" restaura `FORM_VAZIO` e dispara nova busca sem filtros

---

## Layout

✓ Grid ajustado para `col-md-3` nos 4 elementos (origem, destino, data, botões) — linha única sem isolamento dos botões

---

## Regras de Negócio

✓ Ordenação padrão sempre cronológica crescente — sem exceção
✓ Usuário não tem controle de ordenação — opção não existe na interface nem na API
✓ Apenas viagens ATIVA exibidas — filtro `v.status = $1 / 'ATIVA'` mantido
