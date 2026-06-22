# Acceptance — TASK-006-viagens

## US-01 — Cadastrar viagem

✓ POST /viagens implementado com todos os campos obrigatórios
✓ Validação de campos ausentes → 400
✓ Validação de `preco` como número positivo → 400 se inválido
✓ `onibus_id` verificado no banco com `ativo = true` → 400 se inativo ou inexistente
✓ `status` não aceito do cliente — sempre inserido como `'ATIVA'`
✓ Sucesso → 201 com objeto da viagem criada

---

## US-02 — Listar viagens

✓ GET /viagens retorna todas as viagens com JOIN em `onibus`
✓ Resposta inclui `onibus_identificador` e `onibus_placa`
✓ Ordenado por `criado_em DESC`
✓ Resposta com chave `viagens: [...]`

---

## US-03 — Editar viagem

✓ PUT /viagens/:id implementado com mesmas validações do POST
✓ `onibus_id` verificado com `ativo = true` também na edição
✓ Viagem não encontrada → 404
✓ Sucesso → 200 com objeto atualizado

---

## US-04 — Alterar status

✓ PATCH /viagens/:id/status implementado
✓ `status` obrigatório → 400 se ausente
✓ Validação contra lista de 5 valores → 400 se inválido
✓ Viagem não encontrada → 404
✓ Sucesso → 200 com objeto da viagem atualizada

---

## Segurança

✓ Todas as rotas protegidas por `auth` + `adminAuth` via `router.use()`
✓ Perfil USER bloqueado com 403
✓ Queries parametrizadas ($1, $2...) — sem SQL injection
✓ Mensagens de erro genéricas — sem exposição de stack interna

---

## Aderência à Spec

✓ 5 endpoints implementados conforme spec
✓ JOIN em `onibus` no GET retorna `onibus_identificador` e `onibus_placa`
✓ `app.js` registra `/viagens` corretamente
✓ Nenhum arquivo fora do escopo alterado
✓ Nenhuma migration necessária — schema já estava completo

---

## Itens fora do escopo desta task

— Frontend: páginas `ViagensLista` e `ViagensForm` (status marcado externamente)
— Listagem pública de viagens para usuários (task futura)
— Comportamento de cancelamento com reservas vinculadas (task futura)
