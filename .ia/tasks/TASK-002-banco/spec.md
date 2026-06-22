# Spec — TASK-002 Banco Inicial

## Arquitetura da funcionalidade

Esta task adiciona dois elementos ao projeto existente:

1. **Módulo de conexão** no backend (`backend/src/db/index.js`) — pool de conexões com PostgreSQL via `pg.Pool`, usado por todos os repositórios futuros.
2. **Script SQL** em `database/init.sql` — cria as tabelas base na ordem correta respeitando as foreign keys.

Não há novos endpoints. O impacto no frontend é nulo.

---

## Convenções adotadas

- Idioma: português
- Nomenclatura: snake_case
- Tabelas: plural
- Chaves primárias: `id SERIAL PRIMARY KEY`
- Timestamps: `criado_em TIMESTAMP DEFAULT NOW()`
- Status: `VARCHAR` com `CHECK` constraint (não ENUM — mais fácil de alterar futuramente)

---

## Tabelas

### `usuarios`

| Coluna | Tipo | Restrições |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| nome | VARCHAR(255) | NOT NULL |
| email | VARCHAR(255) | NOT NULL, UNIQUE |
| cpf | VARCHAR(14) | NOT NULL, UNIQUE |
| nascimento | DATE | NOT NULL |
| senha | VARCHAR(255) | NOT NULL |
| perfil | VARCHAR(10) | NOT NULL, CHECK IN ('USER', 'ADMIN') |
| criado_em | TIMESTAMP | DEFAULT NOW() |

---

### `onibus`

| Coluna | Tipo | Restrições |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| identificador | VARCHAR(100) | NOT NULL |
| placa | VARCHAR(10) | NOT NULL, UNIQUE |
| marca | VARCHAR(100) | NOT NULL |
| modelo | VARCHAR(100) | NOT NULL |
| total_assentos | INTEGER | NOT NULL, CHECK > 0 |
| criado_em | TIMESTAMP | DEFAULT NOW() |

---

### `assentos`

| Coluna | Tipo | Restrições |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| onibus_id | INTEGER | NOT NULL, FK → onibus.id |
| tipo | VARCHAR(50) | NOT NULL |
| identificador | VARCHAR(10) | NOT NULL |
| criado_em | TIMESTAMP | DEFAULT NOW() |

UNIQUE: `(onibus_id, identificador)`

---

### `viagens`

| Coluna | Tipo | Restrições |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| onibus_id | INTEGER | NOT NULL, FK → onibus.id |
| origem | VARCHAR(255) | NOT NULL |
| destino | VARCHAR(255) | NOT NULL |
| data | DATE | NOT NULL |
| horario | TIME | NOT NULL |
| preco | NUMERIC(10,2) | NOT NULL |
| status | VARCHAR(20) | NOT NULL, DEFAULT 'ATIVA', CHECK IN ('ATIVA','PAUSADA','FINALIZADA','SUSPENSA','CANCELADA') |
| criado_em | TIMESTAMP | DEFAULT NOW() |

---

## Relacionamentos

| FK | Referência |
|---|---|
| `assentos.onibus_id` | `onibus.id` |
| `viagens.onibus_id` | `onibus.id` |

Ordem de criação obrigatória: `usuarios` → `onibus` → `assentos` → `viagens`

---

## Endpoints

Nenhum novo endpoint nesta task.

---

## Integrações externas

Nenhuma.

---

## Arquivos a criar / alterar

| Arquivo | Ação | Descrição |
|---|---|---|
| `database/init.sql` | Alterar | Script completo com criação das 4 tabelas |
| `backend/src/db/index.js` | Criar | Pool de conexão com PostgreSQL |

---

## Impacto no backend

### `backend/src/db/index.js`

- Instanciar `pg.Pool` com as variáveis de ambiente: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- Exportar o pool para uso nos repositórios futuros
- Testar a conexão na inicialização: executar `SELECT 1` e logar sucesso ou erro

### `backend/src/index.js`

- Importar o módulo de conexão para que o teste de conexão rode ao subir o servidor
- Não alterar nada mais

---

## Impacto no frontend

Nenhum. Esta task não altera nenhum arquivo em `frontend/`.

---

## Validações

Garantidas via constraints SQL:

- `usuarios.perfil` aceita apenas `USER` ou `ADMIN`
- `viagens.status` aceita apenas os 5 valores definidos
- `onibus.total_assentos` deve ser positivo
- `usuarios.email` é único
- `usuarios.cpf` é único (VARCHAR(14) para armazenar com máscara, ex: `000.000.000-00`)
- `onibus.placa` é única

---

## Restrições da implementação

- Não criar endpoints
- Não alterar frontend
- Não criar tabelas além das 4 definidas
- Não criar seeds de dados
- Não implementar regras de negócio (triggers, procedures)
- Não expor credenciais do banco em código
