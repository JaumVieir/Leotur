# Acceptance — TASK-007-listagemviagens

## US-01 — Listagem pública

✓ GET /publico/viagens sem middleware de autenticação
✓ Filtro fixo `v.status = 'ATIVA'` como primeiro parâmetro — não sobrescritível pelo cliente
✓ Apenas viagens ATIVAS retornadas
✓ JOIN com `onibus` expõe `tipo_onibus` e `assentos_disponiveis`
✓ Campos internos omitidos (placa, marca, modelo, identificador, onibus_id)
✓ Resposta com chave `viagens: [...]`

---

## US-02 — Pesquisa por origem e destino

✓ Param `origem` → `ILIKE '%valor%'` (parcial, case-insensitive)
✓ Param `destino` → `ILIKE '%valor%'` (parcial, case-insensitive)
✓ Combináveis entre si e com demais filtros

---

## US-03 — Filtros

✓ `data_de` → `v.data >= $n`
✓ `preco_min` → `v.preco >= $n`
✓ `preco_max` → `v.preco <= $n`
✓ `tipo` → `o.tipo = $n` (valor exato)
✓ Todos os filtros combináveis via condições acumuladas dinamicamente

---

## US-04 — Ordenação

✓ `ordem=data_asc` → `v.data ASC, v.horario ASC` (padrão)
✓ `ordem=data_desc` → `v.data DESC, v.horario DESC`
✓ `ordem=preco_asc` → `v.preco ASC`
✓ `ordem=preco_desc` → `v.preco DESC`
✓ Valor inválido cai no padrão `data_asc` sem erro

---

## US-05 — Layout responsivo

— Frontend implementado externamente (status marcado como concluído)

---

## Segurança

✓ Rota pública intencional — sem auth, documentado na spec
✓ `ORDER BY` interpolado apenas com valores de mapa fixo — sem injeção
✓ Todos os parâmetros de filtro via query parametrizada ($1, $2...) — sem SQL injection
✓ Status ATIVA fixo no backend — cliente não pode solicitar outros status

---

## Aderência à Spec

✓ Endpoint `GET /publico/viagens` implementado conforme spec
✓ Todos os 7 query params suportados (origem, destino, data_de, preco_min, preco_max, tipo, ordem)
✓ Campos retornados exatamente conforme tabela da spec
✓ `app.js` registra `/publico` corretamente
✓ Nenhum arquivo fora do escopo alterado
✓ Nenhuma migration necessária
