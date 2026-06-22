# Project Map

## Banco de Dados

### Tabelas

| Tabela | Descrição | TASK |
|---|---|---|
| `usuarios` | Usuários do sistema (USER e ADMIN) | 001 |
| `onibus` | Cadastro de ônibus com tipo e flag `ativo` | 001 / 005 |
| `assentos` | Assentos físicos do ônibus (estrutura estática) | 001 |
| `viagens` | Viagens cadastradas com status e preço | 001 |
| `viagem_assentos` | Assentos por viagem com status dinâmico (LIVRE/OCUPADO/BLOQUEADO/RESERVADO) | 009 |
| `reservas` | Reservas de usuários com status e valor total | 011 |
| `reserva_assentos` | Assentos vinculados a cada reserva | 011 |
| `logs_login` | Registro de acessos por usuário | 001 |

### Migrations

| Arquivo | Descrição |
|---|---|
| `database/init.sql` | Schema base completo |
| `database/migrations/001_onibus_tipo_ativo.sql` | Adiciona colunas `tipo` e `ativo` em `onibus` |
| `database/migrations/002_viagem_assentos.sql` | Cria tabela `viagem_assentos` |
| `database/migrations/003_reservas.sql` | Cria tabelas `reservas` e `reserva_assentos` |
| `database/migrations/004_viagem_imagem.sql` | Adiciona coluna `imagem VARCHAR(255) DEFAULT NULL` em `viagens` |

---

## Backend

### Estrutura

```
backend/
  uploads/                        — Diretório de imagens enviadas (servido em /uploads)
backend/src/
  app.js                          — Express + registro de rotas + serving estático de /uploads
  index.js                        — entry point (porta)
  db/index.js                     — Pool de conexão PostgreSQL
  middleware/
    auth.js                       — Valida JWT, popula req.usuario
    adminAuth.js                  — Valida perfil ADMIN
    upload.js                     — multer: diskStorage, fileFilter (jpeg/png/webp), limite 5MB
  routes/
    health.js                     — GET / (health check)
    auth.js                       — /auth
    onibus.js                     — /onibus (admin)
    viagens.js                    — /viagens (admin + público assentos)
    publico.js                    — /publico (sem auth)
    reservas.js                   — /reservas (user auth)
  controllers/
    authController.js             — login, cadastro
    onibusController.js           — CRUD ônibus
    viagensController.js          — CRUD viagens + status
    assentosController.js         — listar, bloquear, desbloquear assentos
    publicoController.js          — listar viagens, buscar viagem, sugestões
    reservasController.js         — criar reserva, listar minhas reservas
```

### Rotas implementadas

#### Auth — `/auth`
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| POST | `/auth/login` | — | Login com e-mail e senha, retorna JWT |
| POST | `/auth/cadastro` | — | Cadastro de novo usuário |

#### Público — `/publico`
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| GET | `/publico/sugestoes` | — | Origens e destinos distintos de viagens ATIVAS |
| GET | `/publico/viagens` | — | Listagem de viagens ATIVAS com filtros (origem, destino, data) |
| GET | `/publico/viagens/:id` | — | Detalhes de uma viagem |

#### Ônibus — `/onibus` (admin)
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| GET | `/onibus` | ADMIN | Listar ônibus |
| GET | `/onibus/:id` | ADMIN | Buscar ônibus |
| POST | `/onibus` | ADMIN | Cadastrar ônibus |
| PUT | `/onibus/:id` | ADMIN | Editar ônibus |
| PATCH | `/onibus/:id/status` | ADMIN | Ativar/desativar ônibus |

#### Viagens — `/viagens` (admin + público)
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| GET | `/viagens` | ADMIN | Listar viagens (admin) |
| GET | `/viagens/:id` | ADMIN | Buscar viagem (admin) |
| POST | `/viagens` | ADMIN | Criar viagem + gerar viagem_assentos (aceita multipart com imagem) |
| PUT | `/viagens/:id` | ADMIN | Editar viagem (aceita multipart com imagem opcional) |
| PATCH | `/viagens/:id/status` | ADMIN | Alterar status da viagem |
| GET | `/viagens/:id/assentos` | — | Listar assentos com status (público) |
| PATCH | `/viagens/:id/assentos/:numero/bloquear` | ADMIN | Bloquear assento |
| PATCH | `/viagens/:id/assentos/:numero/desbloquear` | ADMIN | Desbloquear assento |

#### Reservas — `/reservas` (user)
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| POST | `/reservas` | USER | Criar reserva (transação com SELECT FOR UPDATE) |
| GET | `/reservas/minhas` | USER | Listar reservas do usuário autenticado |

---

## Frontend

### Estrutura

```
frontend/src/
  App.jsx                         — Roteamento principal
  services/
    auth.js                       — login, cadastro
    publicoService.js             — listarViagensPublicas, buscarViagem, listarAssentos, buscarSugestoes
    reservasService.js            — criarReserva, listarMinhasReservas
    onibusService.js              — CRUD ônibus (admin)
    viagensService.js             — CRUD viagens (admin); criarViagem/editarViagem usam FormData + getAuthHeader sem Content-Type
  assets/
    images/
      Login.png                   — Logo da Leotur (usada no nav e nos painéis de auth)
  pages/
    Login.jsx                     — Autenticação (logo no painel lateral); redireciona USER→/painel, ADMIN→/admin/painel
    Cadastro.jsx                  — Cadastro de usuário (logo no painel lateral)
    Painel.jsx                    — Painel pessoal do usuário (auth guard: sem token→/login, ADMIN→/admin/painel; 4 cards: buscar, reservas, dados, sair)
    ViagensPublicas.jsx           — Home pública com filtros e autocomplete; nav autenticado diferencia USER/ADMIN
    DetalhesViagem.jsx            — Detalhes + seletor de assentos + confirmar reserva; nav autenticado diferencia USER/ADMIN
    MinhasReservas.jsx            — Lista de reservas do usuário; nav autenticado diferencia USER/ADMIN
    admin/
      PainelAdmin.jsx             — Painel exclusivo do administrador (auth guard: token + perfil ADMIN; cards: Viagens, Ônibus, Sair)
      OnibusLista.jsx             — Listagem de ônibus (com nav admin)
      OnibusForm.jsx              — Cadastro/edição de ônibus (com nav admin)
      ViagensLista.jsx            — Listagem de viagens (com nav admin)
      ViagensForm.jsx             — Cadastro/edição de viagens com upload de imagem e pré-visualização (com nav admin)
  components/
    SeletorAssentos/
      SeletorAssentos.jsx         — Mapa visual de assentos com seleção
      SeletorAssentos.css         — Estilos do seletor
```

### Rotas do React Router

| Rota | Componente | Auth |
|---|---|---|
| `/` | ViagensPublicas | — |
| `/viagens` | ViagensPublicas | — |
| `/viagens/:id` | DetalhesViagem | — (reserva exige login) |
| `/login` | Login | — |
| `/cadastro` | Cadastro | — |
| `/painel` | Painel | USER (guard local; ADMIN → /admin/painel) |
| `/minhas-reservas` | MinhasReservas | USER (guard local) |
| `/admin/painel` | PainelAdmin | ADMIN (guard local: token + perfil) |
| `/admin/onibus` | OnibusLista | ADMIN (guard local) |
| `/admin/onibus/novo` | OnibusForm | ADMIN (guard local) |
| `/admin/onibus/:id/editar` | OnibusForm | ADMIN (guard local) |
| `/admin/viagens` | ViagensLista | ADMIN (guard local) |
| `/admin/viagens/nova` | ViagensForm | ADMIN (guard local) |
| `/admin/viagens/:id/editar` | ViagensForm | ADMIN (guard local) |
