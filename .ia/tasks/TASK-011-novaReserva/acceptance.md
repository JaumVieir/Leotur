# Acceptance — TASK-011-novaReserva

## US-01 — Acionar reserva estando autenticado

✓ Sem token: clique em "Reservar" → `navigate('/login')`
✓ Com token: seletor de assentos exibido normalmente
✓ Botão "Reservar" desabilitado (`disabled={!ativa}`) para viagens não ATIVAS

✗ **Após o login, o usuário não retorna à página da viagem**

`navigate('/login')` em `DetalhesViagem.jsx` não passa state nem parâmetro de redirect. `Login.jsx` sempre navega para `/viagens` após autenticação bem-sucedida (linha 22). O usuário perde o contexto da viagem que estava consultando. Critério da story não atendido — spec não endereçou este ponto.

---

## US-02 — Confirmar reserva após selecionar assentos

✓ Botão "Confirmar Reserva" exibido apenas com `mostrarSeletor && assentosSelecionados.length > 0`
✓ Texto do botão exibe quantidade e valor total
✓ Requisição autenticada via `Authorization: Bearer <token>`
✓ `disabled={confirmando}` + texto "Confirmando..." durante request
✓ Em caso de erro: mensagem exibida via `erroReserva` sem sair da página
✓ Redirect para `/minhas-reservas` em caso de sucesso

✗ **Sem mensagem de confirmação antes do redirect**

Story exige "o usuário vê uma mensagem de confirmação e é redirecionado". A implementação faz redirect direto em caso de sucesso sem exibir qualquer feedback intermediário (toast, alert ou mensagem na página).

---

## US-03 — Impedir reserva com assento já ocupado

✓ Backend rejeita com 409 se qualquer assento não estiver LIVRE (`SELECT FOR UPDATE`)
✓ Frontend: mensagem "Um ou mais assentos já foram reservados. Escolha outros assentos."
✓ `setChaveSelector(k => k + 1)` + `key={chaveSelector}` força remount e recarrega assentos
✓ `setAssentosSelecionados([])` limpa seleção após 409

---

## US-04 — Impedir reserva em viagem inativa

✓ Backend: `viagem.status !== 'ATIVA'` → 400 com `{ erro: 'Viagem não está ativa' }`
✓ Frontend: erro 400 cai no branch `else { setErroReserva(err.message) }` — exibe mensagem
✓ Botão "Reservar" desabilitado no frontend como defesa em camadas

---

## US-05 — Listar minhas reservas

✓ `/minhas-reservas` registrada em `App.jsx`
✓ Guard: `localStorage.getItem('token')` ausente → `navigate('/login')`
✓ `GET /reservas/minhas` com `WHERE r.usuario_id = $1 ORDER BY r.criado_em DESC`
✓ Cada card exibe: origem → destino, data, horário, tipo de ônibus, status (badge), valor total
✓ Estado vazio: "Você ainda não possui reservas" com link para /viagens
✓ Estado de carregamento exibido enquanto fetch pendente

---

## US-06 — Ver detalhes de uma reserva

✓ Clique no card alterna `expandidaId` — expansão inline
✓ Detalhes expandidos exibem: assentos (números), total de passageiros, valor total, status
✓ Origem, destino, data, horário e tipo de ônibus visíveis no header/meta do card (sempre visíveis)
✓ Badge de status com cores corretas: PENDENTE (amarelo), PAGA (verde), CANCELADA (cinza), ESTORNADA (vermelho)

---

## Regras de Negócio

✓ Autenticação obrigatória — `auth` middleware em `POST /reservas` e `GET /reservas/minhas`
✓ Viagem deve estar ATIVA — validado dentro da transação
✓ Assentos devem estar LIVRES — `SELECT FOR UPDATE` + verificação de status e contagem
✓ Exclusividade por viagem — garantida pelo `FOR UPDATE` e verificação antes do INSERT
✓ Atomicidade — BEGIN/COMMIT com ROLLBACK em qualquer falha
✓ Isolamento de dados — `WHERE r.usuario_id = $1`
✓ Status inicial `PENDENTE` — hardcoded no INSERT e no DEFAULT do schema
✓ Valor total calculado no backend — `preco × assentosNums.length`

---

## Integração Frontend ↔ Backend

✓ `reservasService.js` envia `Authorization: Bearer <token>` em ambas as funções
✓ `criarReserva` propaga `err.status` para tratamento de 409 no frontend
✓ `listarMinhasReservas` consome `{ reservas: [...] }` corretamente
✓ Schema de resposta do `GET /reservas/minhas` inclui todos os campos usados pelo frontend (`assentos`, `tipo_onibus`, `horario`, etc.)

---

## Itens Pendentes de Ação (não bloqueiam entrega mas devem ser registrados)

| # | Critério | Impacto |
|---|---|---|
| 1 | Retorno à viagem após login (US-01) | UX degradada — usuário perde contexto |
| 2 | Mensagem de confirmação antes do redirect (US-02) | Feedback de sucesso ausente |
