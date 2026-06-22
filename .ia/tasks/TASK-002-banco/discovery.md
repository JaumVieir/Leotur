# Discovery — TASK-002 Banco Inicial

## Objetivo da task

Criar a estrutura de banco de dados base do sistema: conexão backend → PostgreSQL, tabelas fundamentais, chaves primárias e foreign keys. Sem regras de negócio, sem reservas, sem assentos, sem pagamentos.

---

## Módulos impactados

| Módulo | Situação | Ação |
|---|---|---|
| `database/` | Existe com `init.sql` vazio | Adicionar script SQL com criação das tabelas base |
| `backend/src/` | Existe sem conexão com banco | Criar módulo de conexão com PostgreSQL usando `pg` |
| `backend/.env.example` | Existe com variáveis do banco documentadas | Sem alteração necessária |

---

## Tabelas impactadas

Tabelas a criar nesta task (tabelas base):

| Tabela | Motivo |
|---|---|
| `usuarios` | Base para autenticação e perfis (USER / ADMIN) |
| `onibus` | Base para viagens — toda viagem usa um ônibus |
| `viagens` | Entidade central do sistema |

Tabelas fora do escopo desta task:

| Tabela | Motivo |
|---|---|
| `reservas` | Explicitamente fora do escopo |
| `assentos` | Explicitamente fora do escopo |
| `pagamentos` | Explicitamente fora do escopo |
| `passageiros` | Depende de reservas — fora do escopo |

---

## Relacionamentos identificados (nesta task)

- `viagens.onibus_id` → `onibus.id`

---

## Integrações impactadas

- **PostgreSQL** — primeira conexão real do backend com o banco de dados.

---

## Dependências

- TASK-001-estrutura concluída (`backend/` e `database/` já existem) ✓
- `pg` já listado em `backend/package.json` ✓
- PostgreSQL instalado e rodando no ambiente do desenvolvedor
- `backend/.env` local configurado com credenciais reais

---

## Riscos

| Risco | Probabilidade | Observação |
|---|---|---|
| Convenção de nomenclatura não definida (pt vs en, singular vs plural) | Alta | Precisa ser decidida na Spec antes da implementação |
| Tipo de campo para status (VARCHAR vs ENUM PostgreSQL) | Média | ENUM é mais restrito mas menos flexível; precisa decidir na Spec |
| Ordem de criação das tabelas por FK | Baixa | `onibus` deve ser criada antes de `viagens` |
| `.env` local não configurado com banco real | Média | Desenvolvedor precisa criar `.env` a partir do `.env.example` |

---

## Itens fora do escopo

- Tabelas de reservas, assentos, pagamentos e passageiros
- Seeds de dados
- Stored procedures e triggers
- Constraints complexas de regras de negócio
- Dashboard e relatórios
