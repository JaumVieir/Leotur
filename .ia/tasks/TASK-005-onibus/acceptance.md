# Acceptance — TASK-005-onibus

## US-01 — Cadastrar ônibus

✓ POST /onibus implementado com todos os campos obrigatórios
✓ Validação de campos ausentes → 400
✓ Validação de `tipo` contra lista de 5 valores → 400 se inválido
✓ Validação de `total_assentos` como inteiro positivo → 400 se inválido
✓ Placa normalizada para maiúsculas antes de inserir
✓ Conflito de placa (constraint UNIQUE) → 409
✓ Sucesso → 201 com objeto do ônibus criado

---

## US-02 — Listar ônibus

✓ GET /onibus retorna todos os ônibus ordenados por criado_em DESC
✓ Suporte a query param `?ativo=true` para filtrar apenas ativos
✓ Resposta com chave `onibus: [...]`

---

## US-03 — Editar ônibus

✓ PUT /onibus/:id implementado com mesmas validações do POST
✓ Ônibus não encontrado → 404
✓ Placa duplicada → 409
✓ Sucesso → 200 com objeto atualizado

---

## US-04 — Desativar ônibus

✓ PATCH /onibus/:id/desativar implementado (soft delete)
✓ Atualiza campo `ativo = false` — registro permanece no banco
✓ Ônibus não encontrado → 404
✓ Sucesso → 200 com mensagem

---

## Segurança

✓ Todas as rotas protegidas por `auth` + `adminAuth` via `router.use()`
✓ Perfil USER bloqueado com 403 `'Acesso restrito a administradores'`
✓ Mensagens de erro genéricas — sem exposição de stack ou estrutura interna
✓ Queries parametrizadas ($1, $2...) — sem SQL injection

---

## Aderência à Spec

✓ 5 endpoints implementados conforme spec (GET /, GET /:id, POST /, PUT /:id, PATCH /:id/desativar)
✓ Migration `001_onibus_tipo_ativo.sql` aplicada no Railway — colunas `tipo` e `ativo` confirmadas
✓ `adminAuth.js` criado e encadeado após `auth.js`
✓ `app.js` registra `/onibus` com as rotas corretas
✓ Nenhum arquivo fora do escopo alterado

---

## Itens não implementados nesta etapa (fora do escopo do task)

— Frontend: páginas `OnibusLista` e `OnibusForm` (status marcado como concluído externamente)
— Reativação de ônibus desativado (não previsto na story)
— Vínculo com viagens para bloquear ônibus desativado (competência de TASK-005-viagens)
