# Discovery — TASK-001 Estrutura inicial do projeto

## Objetivo da task

Criar a estrutura base do projeto (frontend, backend, database) com configurações mínimas para que os agentes seguintes possam trabalhar sobre uma base funcional. Sem funcionalidades de negócio.

---

## Módulos impactados

| Módulo | Situação | Ação |
|---|---|---|
| `frontend/` | Inexistente | Criar do zero com React + Vite |
| `backend/` | Inexistente | Criar do zero com Node.js + Express |
| `database/` | Inexistente | Criar pasta com scripts SQL iniciais |

---

## Tabelas impactadas

Nenhuma. Esta task não cria nem altera schema de banco de dados.

---

## Integrações impactadas

Nenhuma. A integração com Asaas está explicitamente fora do escopo desta task.

---

## Dependências

- Node.js disponível no ambiente
- npm disponível no ambiente
- PostgreSQL disponível (necessário apenas em tasks futuras)

---

## Riscos

| Risco | Probabilidade | Observação |
|---|---|---|
| Conflito de versões entre dependências | Baixa | Fixar versões no `package.json` |
| Estrutura de pastas não refletir o padrão esperado | Média | `project-map.md` está vazio; o agente Spec deverá gerá-lo após esta task |
| `.env.example` incompleto | Média | Definir apenas variáveis conhecidas agora; completar nas tasks de funcionalidade |

---

## Itens fora do escopo

- Autenticação (Login / Cadastro)
- Reservas
- Pagamentos
- Seleção de assentos
- Dashboard administrativo
- Integração com Asaas
- Qualquer regra de negócio
