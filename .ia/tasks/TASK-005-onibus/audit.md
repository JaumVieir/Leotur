# Audit — TASK-005-onibus

**Resultado:** APROVADO com 1 observação de baixa severidade

---

## Segurança / Autenticação

✓ Nenhum dado sensível hardcoded — token lido de `localStorage`, `JWT_SECRET` do env
✓ Todas as rotas `/onibus` protegidas por `router.use(auth, adminAuth)` — sem rota descoberta
✓ `adminAuth` acessa `req.usuario.perfil` com segurança — só é chamado após `auth` chamar `next()`
✓ Perfil USER → 403 `"Acesso restrito a administradores"` — sem revelar estrutura interna
✓ Queries parametrizadas em todos os SELECTs, INSERTs e UPDATEs — sem SQL injection

---

## Validação de entradas

✓ `criar` e `editar`: 6 campos obrigatórios validados; `tipo` contra lista de 5 valores; `total_assentos` como inteiro positivo
✓ Frontend: `total_assentos` enviado como `parseInt(..., 10)`, `type="number" min="1"`, select com opções fixas para `tipo`

✗ **`buscarPorId` e `desativar` retornam 500 para `:id` não-numérico** (ex: `/onibus/abc`)
- Causa: PostgreSQL lança `invalid input syntax for type integer`, cai no `catch` genérico → 500
- Correto seria 400 com mensagem `"ID inválido"`
- Não é vulnerabilidade de segurança — queries parametrizadas bloqueiam SQL injection
- Severidade: baixa — não bloqueia entrega

---

## Escopo

✓ Exatamente os 9 arquivos da spec criados/alterados — nenhum fora do escopo
✓ Nenhuma funcionalidade além das 5 rotas e 3 páginas definidas
✓ `init.sql` não alterado — migration em arquivo separado conforme spec

---

## Schema

✓ Migration `001_onibus_tipo_ativo.sql` adiciona exatamente `tipo VARCHAR(20) NOT NULL DEFAULT 'CONVENCIONAL' CHECK (...)` e `ativo BOOLEAN NOT NULL DEFAULT true` — idêntico ao aprovado na spec

---

## Contratos da API

✓ `GET /onibus` → `{ onibus: [...] }` — frontend consome `data.onibus`
✓ `GET /onibus/:id` → objeto direto (`rows[0]`) — frontend acessa `o.campo` diretamente
✓ `POST /onibus` → 201 `{ mensagem, onibus }`
✓ `PUT /onibus/:id` → 200 `{ mensagem, onibus }`
✓ `PATCH /onibus/:id/desativar` → 200 `{ mensagem }`
✓ Placa normalizada para maiúsculas no backend (`placa.toUpperCase()`) — consistência garantida

---

## Regras de negócio

✓ 5 tipos válidos — validados no backend e como select fixo no frontend
✓ Placa única — constraint UNIQUE + err.code `'23505'` → 409
✓ Soft delete — `UPDATE SET ativo = false`, registro permanece no banco
✓ Botão "Desativar" renderizado apenas quando `o.ativo === true`
✓ Ônibus inativo permanece visível na listagem com badge "Inativo"
✓ Acesso frontend bloqueado: `useEffect` verifica `usuario.perfil !== 'ADMIN'` antes de qualquer chamada à API
