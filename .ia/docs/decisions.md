# Decisions

## Autenticação

- JWT armazenado em `localStorage` (`token` e `usuario`)
- Middleware `auth.js` valida o token e popula `req.usuario` com `{ id, perfil }`
- Middleware `adminAuth.js` verifica `req.usuario.perfil === 'ADMIN'`
- Guard de autenticação no frontend é feito lendo `localStorage.getItem('token')` diretamente nos componentes
- Não existe componente de rota protegida (PrivateRoute) — cada página faz seu próprio guard

## Reservas

- Criação de reserva usa `SELECT ... FOR UPDATE` em `viagem_assentos` dentro de uma transação para prevenir dupla reserva simultânea
- Valor total calculado no backend (`preco × quantidade de assentos`) — valor não é aceito do cliente
- Status inicial de toda reserva é `PENDENTE`
- Assentos confirmados têm `viagem_assentos.status` atualizado para `RESERVADO` atomicamente na mesma transação
- Seleção de assentos é estado local do frontend — não persiste até o usuário confirmar

## Listagem Pública de Viagens

- Apenas viagens com `status = 'ATIVA'` aparecem na listagem pública e nas sugestões de origem/destino
- Ordenação sempre fixa: `v.data ASC, v.horario ASC` — o usuário não pode alterar
- Filtros disponíveis na busca pública: origem (ILIKE), destino (ILIKE), data a partir de
- Filtros removidos (TASK-013): preço mínimo, preço máximo, tipo de ônibus, ordenação manual
- Sugestões de origem/destino carregadas uma vez ao montar o componente via `GET /publico/sugestoes`
- Filtragem das sugestões é feita no frontend (client-side) sem chamadas adicionais à API

## Redirecionamento Pós-Login

- `USER` após login → `/painel` (painel pessoal)
- `ADMIN` após login → `/admin/painel` (painel administrativo)
- Decisão baseada em `data.usuario?.perfil` retornado pelo backend no login
- `/painel` tem auth guard local: sem token → `/login`; perfil ADMIN → `/admin/painel`
- `/admin/painel` tem auth guard local: sem token ou perfil ≠ ADMIN → `/login`
- Logout: `removeItem('token')` + `removeItem('usuario')` + navigate(`/`)
- "Meus dados" no painel: leitura apenas de `localStorage` — sem endpoint de perfil

## Nav Autenticado (páginas públicas)

- Quando usuário logado tem perfil `USER`: nav exibe "Meu Painel" → `/painel`
- Quando usuário logado tem perfil `ADMIN`: nav exibe "Painel Admin" → `/admin/painel`
- Quando deslogado: nav exibe "Cadastro" + "Entrar"
- Leitura de auth síncrona: `localStorage.getItem('token')` + `JSON.parse(localStorage.getItem('usuario'))` no corpo do componente, sem `useEffect`
- Sem componente de nav compartilhado — lógica replicada inline em cada página

## Nav Administrativo (páginas admin)

- Todas as páginas admin possuem nav inline: logo LEOTUR + badge "Admin" + link "Painel Admin" → `/admin/painel` + botão "Sair"
- Sem componente `<Navbar>` compartilhado

## Home

- A rota `/` exibe a listagem pública de viagens (TASK-012) — sem redirecionamento para login
- Login só é exigido quando o usuário tenta reservar

## Assentos

- `viagem_assentos` é gerada automaticamente ao criar uma viagem, com base no `total_assentos` do ônibus
- Status válidos: `LIVRE`, `OCUPADO`, `BLOQUEADO`, `RESERVADO`
- `RESERVADO` e `OCUPADO` têm o mesmo visual no seletor de assentos (vermelho)
- Admin pode bloquear/desbloquear assentos individualmente via PATCH

## Ônibus

- Ônibus tem flag `ativo` — apenas ônibus ativos podem ser vinculados a novas viagens
- O tipo do ônibus (`CONVENCIONAL`, `EXECUTIVO`, `SEMI_LEITO`, `LEITO`, `LEITO_CAMA`) define o layout visual no seletor de assentos

## Padrões de API

- Erros retornam sempre `{ erro: 'mensagem' }`
- Sucesso de criação retorna HTTP 201; leituras retornam 200
- Queries sempre parametrizadas (`$1, $2...`) — sem concatenação de strings

## Upload de Imagens

- Imagens de capa de viagens são armazenadas em `backend/uploads/` (filesystem local)
- Upload processado por `multer` com `diskStorage` — middleware `upload.js` aplicado nas rotas `POST /viagens` e `PUT /viagens/:id`
- Nome do arquivo gerado pelo backend: `${Date.now()}-${random}${ext}` — nenhum input do cliente compõe o nome
- Formatos aceitos: `image/jpeg`, `image/png`, `image/webp` — validado por `fileFilter` no backend + `accept` no input HTML
- Limite de 5 MB imposto pelo multer antes de gravar no disco
- Coluna `imagem VARCHAR(255) DEFAULT NULL` — campo nullable, viagem pode existir sem imagem
- Ao editar viagem sem enviar nova imagem, imagem anterior é preservada (duas queries distintas no controller)
- Frontend usa `getAuthHeader()` (sem `Content-Type`) para uploads — browser define boundary do multipart automaticamente
- Demais funções do `viagensService.js` continuam usando `getHeaders()` com `Content-Type: application/json`
- Fallback visual: picsum.photos usado quando `viagem.imagem` é null, tanto nos cards quanto nos detalhes
- Arquivos órfãos (imagem anterior ao editar) permanecem no disco — exclusão automática fora do escopo

## Layout — DetalhesViagem

- `.detalhe-body` usa `grid-template-columns: 1fr 1fr 280px` em desktop (≥1025px)
- Breakpoint intermediário `768px–1024px`: `1fr 280px` com booking card em `grid-row: 1/3` (fixo à direita)
- Mobile (≤767px): 1 coluna, booking card com `order: -1`
- `.detalhe-body > * { min-width: 0 }` — evita grid blowout pelo `min-width: auto` padrão dos grid items
- `.seletor-onibus` usa `display: block; width: fit-content; max-width: 100%` — contido no container sem overflow

## Pagamento

- Integração com Asaas (PIX e cartão) ainda não implementada — task futura
- Webhook de confirmação de pagamento ainda não implementado
