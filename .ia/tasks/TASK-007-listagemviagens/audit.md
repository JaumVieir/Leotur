# Audit — TASK-007-listagemviagens

## Resumo Executivo

Entrega aprovada sem bloqueadores. Três observações de baixa severidade documentadas abaixo — nenhuma afeta segurança ou corretude funcional para o estágio atual do projeto.

---

## Checklist de Segurança

### Autenticação / Autorização
✓ Rota `GET /publico/viagens` registrada em `publico.js` sem nenhum middleware de autenticação — comportamento intencional e correto conforme spec.  
✓ Frontend não envia cabeçalho `Authorization` (`publicoService.js` usa `fetch` simples, sem `getHeaders()`).  
✓ Página `/viagens` não possui guard de admin — correto para rota pública.

### SQL Injection
✓ `ORDER BY` usa exclusivamente valores do mapa `ORDENS_VALIDAS`. O input do cliente (`ordem`) é usado apenas como chave de lookup — nunca interpolado diretamente na query.  
✓ Todos os filtros dinâmicos (origem, destino, data_de, preco_min, preco_max, tipo) são adicionados ao array `params` e referenciados como `$n` — zero interpolação de dados do cliente na string SQL.  
✓ Wildcards `%` para ILIKE são concatenados ao valor *antes* de entrar em `params`, não na query string — portanto parametrizados corretamente.

### XSS
✓ React escapa automaticamente todos os valores renderizados (`{v.origem}`, `{v.destino}`, etc.). Nenhum `dangerouslySetInnerHTML`.

### Exposição de Dados
✓ Campos internos omitidos da resposta: `placa`, `marca`, `modelo`, `identificador`, `onibus_id`, `status`, `ativo`.  
✓ Nenhum dado de autenticação ou perfil de usuário exposto.

---

## Checklist de Escopo

✓ Apenas arquivos frontend criados/modificados: `publicoService.js`, `ViagensPublicas.jsx`, `App.jsx` (adição de rota).  
✓ Nenhum arquivo de backend alterado.  
✓ Nenhuma migration criada (desnecessária conforme spec).  
✓ `listarOnibusAtivos` não foi adicionada a `publicoService.js` — sem contaminação de escopo.

---

## Checklist de Aderência à Spec

✓ Endpoint `GET /publico/viagens` implementado e acessível.  
✓ Todos os 7 query params suportados: `origem`, `destino`, `data_de`, `preco_min`, `preco_max`, `tipo`, `ordem`.  
✓ Params vazios excluídos do `URLSearchParams` (guarda `value !== '' && value !== null && value !== undefined`).  
✓ `ordem` padrão `data_asc` definido em `FORM_VAZIO` — enviado em todas as buscas.  
✓ `handleLimpar` passa `FORM_VAZIO` diretamente para `buscarComFiltros` — evita stale closure do estado React.  
✓ Resposta consumida como `data.viagens` — alinha com `{ viagens: rows }` do controller.  
✓ `formatarData` lida com separador `T` de timestamps PostgreSQL.  
✓ `v.horario.slice(0, 5)` normaliza `HH:MM:SS` → `HH:MM`.  
✓ `tipo_onibus` exibido via `TIPO_LABELS` com fallback ao valor bruto.  
✓ Rota `/viagens` registrada em `App.jsx`.

---

## Observações (Baixa Severidade — Não Bloqueiam)

**OBS-01 — Parâmetros numéricos inválidos causam HTTP 500**  
`Number('abc')` → `NaN`; PostgreSQL rejeita `NaN` como parâmetro numérico e lança exceção capturada pelo `catch` genérico → 500. O correto seria retornar 400. Sem impacto de segurança (queries parametrizadas). Mesma classe de problema observada em TASK-005 e TASK-006.

**OBS-02 — `assentos_disponiveis` reflete `total_assentos`, não assentos livres**  
A query usa `o.total_assentos AS assentos_disponiveis`. Como o sistema não possui módulo de reservas, este é o comportamento esperado neste estágio. O nome do campo na resposta pode gerar expectativa incorreta em versões futuras. Apropriado documentar para a task de reservas.

**OBS-03 — `cors()` sem restrição de origem**  
`app.js` usa `cors()` puro, permitindo qualquer origem. Adequado para desenvolvimento; deverá ser restringido em produção.

---

## Veredicto

**APROVADO** — Implementação segura, dentro do escopo, aderente à spec. Observações documentadas para rastreabilidade; nenhuma requer correção antes da entrega.
