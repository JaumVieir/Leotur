# Audit — TASK-013-UXRefinamento

## Segurança

✓ Nenhum dado sensível exposto
✓ Redução de superfície: backend não processa mais `preco_min`, `preco_max`, `tipo`, `ordem` — parâmetros enviados diretamente via URL são ignorados
✓ Queries parametrizadas mantidas (`$1, $2...`) — sem risco de SQL injection
✓ `ORDER BY` fixo hardcoded na query — sem interpolação de string de ordenação (eliminado vetor de injection que existia via `ORDENS_VALIDAS`)

---

## Escopo

✓ Apenas 2 arquivos alterados conforme a spec
✓ Sem funcionalidades adicionadas além do que a task define
✓ `TIPO_LABELS` mantido — ainda usado nos cards de viagem (correto, fora do escopo de remoção)
✓ Autocomplete de origem/destino (TASK-012) preservado integralmente

---

## Contratos da API

✓ `GET /publico/viagens` continua aceitando `origem`, `destino`, `data_de` — contrato público mantido
✓ Parâmetros removidos (`preco_min`, `preco_max`, `tipo`, `ordem`) são simplesmente ignorados se enviados — sem quebra de compatibilidade para clientes existentes
✓ Resposta `{ viagens: [...] }` inalterada

---

## Regras de Negócio

✓ Ordenação cronológica crescente fixada no banco — não pode ser contornada pelo frontend ou por chamadas diretas à API
✓ Filtro `status = 'ATIVA'` mantido como primeira condição obrigatória
✓ Filtros restantes (origem, destino, data) funcionam corretamente com queries parametrizadas

---

## Schema

✓ Nenhuma alteração de schema
