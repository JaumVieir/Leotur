# Discovery — TASK-003 Autenticação

## Objetivo da task

Implementar cadastro e login de usuários com JWT e bcrypt. Criar o middleware de autenticação base que protegerá as rotas das tasks seguintes. Impacta backend e frontend.

---

## Módulos impactados

| Módulo | Situação | Ação |
|---|---|---|
| `backend/src/routes/` | Existe apenas `health.js` | Criar `auth.js` com POST /auth/cadastro e POST /auth/login |
| `backend/src/` | Sem estrutura de camadas | Criar `controllers/`, `middleware/` |
| `backend/src/app.js` | Registra apenas rota health | Registrar rota auth |
| `frontend/src/` | Apenas placeholder | Criar páginas /login e /cadastro, configurar React Router |
| `frontend/src/App.jsx` | Placeholder `<h1>LeoTur</h1>` | Substituir por rotas com React Router |

---

## Tabelas impactadas

| Tabela | Operação |
|---|---|
| `usuarios` | INSERT (cadastro), SELECT por email (login) |
| `logs_login` | INSERT a cada login bem-sucedido (nova tabela) |

**Decisão:** login será registrado em tabela separada `logs_login` — mantém histórico completo de acessos sem alterar a tabela `usuarios`.

---

## Integrações impactadas

| Integração | Status |
|---|---|
| `jsonwebtoken` | Já instalado em `backend/package.json` |
| `bcrypt` | Já instalado em `backend/package.json` |
| `JWT_SECRET` | Existe no `.env.example` mas está vazio no `.env` — **precisa ser configurado antes dos testes** |

---

## Dependências

- TASK-002-banco concluída — tabela `usuarios` existe com campos necessários ✓
- `JWT_SECRET` deve ser definido no `backend/.env` antes da implementação
- React Router já listado em `frontend/package.json` ✓

---

## Riscos

| Risco | Probabilidade | Observação |
|---|---|---|
| `JWT_SECRET` vazio no `.env` | Alta | Tokens não serão gerados sem essa variável |
| Estrutura de camadas do backend não definida | Alta | Primeira rota real — padrão precisa ser estabelecido agora |
| Validação de CPF com máscara | Média | Definir se valida formato ou apenas armazena |
| Concorrência no cadastro (email/CPF duplicado) | Baixa | UNIQUE no banco garante, mas resposta de erro precisa ser tratada |

---

## Itens fora do escopo

- Recuperação de senha
- Permissões avançadas por rota (além do middleware base)
- Redirecionamento por perfil (USER vs ADMIN)
- Dashboard administrativo
- Qualquer outra funcionalidade além de cadastro e login
