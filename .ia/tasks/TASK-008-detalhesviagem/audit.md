# Audit — TASK-008-detalhesviagem

## Resumo Executivo

Entrega aprovada sem bloqueadores. Duas observações de baixa severidade documentadas — nenhuma afeta segurança ou corretude funcional para o estágio atual do projeto.

---

## Segurança

✓ Rota `GET /publico/viagens/:id` sem middleware de autenticação — intencional e correto conforme spec  
✓ ID da URL via query parametrizada (`$1`) — sem SQL injection  
✓ Campos internos do ônibus omitidos da resposta (placa, marca, modelo, identificador, onibus_id)  
✓ Nenhum dado sensível exposto (sem tokens, perfis, senhas)  
✓ Frontend não envia cabeçalho `Authorization` — `buscarViagem` usa `fetch` simples  
✓ React escapa todos os valores renderizados — sem risco de XSS  

---

## Escopo

✓ Backend: apenas `publicoController.js` (nova função `buscarPublico`) e `routes/publico.js` (nova rota) alterados  
✓ Frontend: `publicoService.js` (nova função), `DetalhesViagem.jsx` (criada), `App.jsx` (nova rota), `ViagensPublicas.jsx` (link "Ver detalhes"), `index.css` (novos estilos) — todos dentro do escopo aprovado  
✓ Nenhum arquivo de admin, autenticação ou banco de dados tocado  
✓ `listarPublico` e demais rotas existentes preservados intactos  
✓ Nenhuma migration criada (desnecessária conforme spec)  

---

## Aderência à Spec

✓ `GET /publico/viagens/:id` implementado e roteado corretamente  
✓ Todos os campos da spec retornados: id, origem, destino, data, horario, preco, status, tipo_onibus, total_assentos, assentos_disponiveis  
✓ 404 com `{ "erro": "Viagem não encontrada" }` quando `rows[0]` é undefined  
✓ `buscarViagem(id)` adicionada a `publicoService.js`; `err.status` propagado para distinguir 404 de erros genéricos no componente  
✓ Rota `/viagens/:id` registrada em `App.jsx`  
✓ Foto do destino via `picsum.photos/seed/{destino}/600/400` — sem coluna adicional no banco, seed garante consistência por destino; URL externa pública sem autenticação  

---

## Regras de Negócio (Story)

✓ **US-01** — Página acessível sem login; exibe origem, destino, data, horário, preço, tipo, total de assentos, assentos disponíveis, status  
✓ **US-02** — Botão "Reservar" sempre exibido; habilitado apenas quando `status === 'ATIVA'`; mensagens por status corretas:  
&nbsp;&nbsp;&nbsp;&nbsp;PAUSADA → "Reservas pausadas temporariamente"  
&nbsp;&nbsp;&nbsp;&nbsp;SUSPENSA → "Viagem suspensa"  
&nbsp;&nbsp;&nbsp;&nbsp;CANCELADA → "Viagem cancelada"  
&nbsp;&nbsp;&nbsp;&nbsp;FINALIZADA → "Viagem encerrada"  
✓ **US-03** — 404 → `naoEncontrada = true` → página amigável com "Ver outras viagens" → `/viagens`; sem stack trace ou mensagem técnica  

---

## Observações (Baixa Severidade — Não Bloqueiam)

**OBS-01 — `:id` não-numérico causa HTTP 500**  
`buscarPublico` passa `id` direto ao PostgreSQL via `$1`. Um valor não-numérico (ex: `/viagens/abc`) gera erro de parse no PG, capturado pelo `catch` genérico → 500. O correto seria 400. Sem impacto de segurança (query parametrizada). Padrão recorrente desde TASK-005; recomendável resolver em refactor transversal.

**OBS-02 — Join com ônibus sem filtro `o.ativo = true`**  
`buscarPublico` não verifica se o ônibus vinculado está ativo. Uma viagem associada a um ônibus desativado seria retornada normalmente. A spec não exige esse filtro; o comportamento pode ser intencional (desativar ônibus não cancela viagens automaticamente). Recomendável definir política explícita na task de gestão de ônibus × viagens.

---

## Veredicto

**APROVADO** — Implementação segura, dentro do escopo, aderente à spec e às regras de negócio da story. Observações registradas para rastreabilidade.
