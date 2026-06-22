# Audit — TASK-006-viagens

**Resultado:** APROVADO com 1 observação de baixa severidade

---

## Segurança / Autenticação

✓ Nenhum dado sensível hardcoded — token lido de `localStorage`, `JWT_SECRET` do env
✓ `router.use(auth, adminAuth)` cobre todas as 5 rotas — sem rota descoberta
✓ Perfil USER → 403 sem revelar estrutura interna
✓ Queries parametrizadas em todos os SELECTs, INSERTs e UPDATEs — sem SQL injection
✓ Frontend: `useEffect` verifica `usuario.perfil !== 'ADMIN'` antes de qualquer chamada à API

---

## Validação de entradas

✓ `criar` e `editar`: 6 campos obrigatórios; `preco` validado como número positivo; `onibus_id` verificado no banco com `ativo = true`
✓ `alterarStatus`: `status` obrigatório e validado contra lista de 5 valores
✓ `status` não extraído do body em `criar` — INSERT sempre usa `'ATIVA'` hardcoded; payload extra do cliente é ignorado
✓ Frontend: `onibus_id` como `parseInt`, `preco` como `parseFloat`, `min="0.01"`, `required` em todos os campos

✗ **`buscarPorId` e `editar` retornam 500 para `:id` não-numérico**
- PostgreSQL lança `invalid input syntax for type integer`, cai no `catch` genérico → 500
- Correto seria 400 com mensagem descritiva
- Sem impacto de segurança — queries parametrizadas
- Severidade: baixa — reincidência do padrão registrado em TASK-005, não bloqueia entrega

---

## Escopo

✓ Exatamente os 7 arquivos da spec criados/alterados — nenhum fora do escopo
✓ `listarOnibusAtivos()` em `viagensService.js` é helper necessária para `GET /onibus?ativo=true` sem modificar `onibusService.js` (fora do escopo)
✓ Nenhuma migration criada — schema `viagens` já estava completo conforme spec

---

## Contratos da API

✓ `GET /viagens` → `{ viagens: [...] }` com `onibus_identificador` e `onibus_placa` do JOIN — frontend consome `data.viagens`
✓ `GET /viagens/:id` → objeto direto (`rows[0]`) — frontend acessa `v.campo` diretamente
✓ `PATCH /viagens/:id/status` → frontend envia `{ status }`, atualização otimista do estado local, `carregar()` em falha para reverter
✓ `POST` e `PUT` → frontend navega para lista após sucesso

---

## Regras de negócio

✓ Ônibus inativo bloqueado no backend (`ativo = true` na query) e no frontend (select carrega `?ativo=true`)
✓ `status` inicial sempre `'ATIVA'` — não aceito do cliente na criação
✓ 5 status válidos validados no backend e expostos como select fixo no frontend
✓ Acesso restrito ADMIN em backend (middleware) e frontend (verificação no `useEffect`)
