# Acceptance — TASK-008-detalhesviagem

## US-01 — Detalhes da viagem

✓ GET /publico/viagens/:id implementado sem middleware de autenticação
✓ JOIN com `onibus` retorna `tipo_onibus`, `total_assentos` e `assentos_disponiveis`
✓ Campo `status` incluído na resposta (necessário para controle do botão Reservar)
✓ Viagem não encontrada → 404 `{ "erro": "Viagem não encontrada" }`
✓ Todos os campos da spec retornados: id, origem, destino, data, horario, preco, status, tipo_onibus, total_assentos, assentos_disponiveis
✓ Campos internos do ônibus omitidos (placa, marca, modelo, identificador)
✓ Foto do destino exibida via `picsum.photos` com seed do nome do destino — layout 3 colunas (foto | info | reserva)

---

## US-02 — Botão "Reservar"

— Implementado no frontend (status marcado externamente como concluído)

---

## US-03 — Página de erro para viagem inexistente

✓ Backend retorna 404 com mensagem amigável
— Tratamento visual no frontend (status marcado externamente como concluído)

---

## Segurança

✓ Rota pública intencional — sem auth
✓ ID da URL via query parametrizada ($1) — sem SQL injection
✓ Campos internos do ônibus não expostos
✓ Nenhum dado sensível retornado

---

## Aderência à Spec

✓ Endpoint `GET /publico/viagens/:id` implementado conforme spec
✓ Campos retornados exatamente conforme tabela da spec
✓ Nenhum arquivo novo criado no backend — apenas alterações nos arquivos existentes
✓ Nenhuma migration necessária
✓ TASK-007 não foi afetada — `listarPublico` permanece intacta
✓ Cards de `ViagensPublicas` possuem link "Ver detalhes" → `/viagens/:id`
