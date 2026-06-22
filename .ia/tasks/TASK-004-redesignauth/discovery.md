# Discovery — TASK-004 Redesign Auth

## Objetivo da task

Melhorar a aparência e experiência das telas de login e cadastro já implementadas. Sem alterar lógica, endpoints, banco ou regras de negócio.

---

## Módulos impactados

| Módulo | Situação | Ação |
|---|---|---|
| `frontend/src/pages/Login.jsx` | Implementado com visual básico | Refinar HTML/JSX e classes CSS |
| `frontend/src/pages/Cadastro.jsx` | Implementado com visual básico | Refinar HTML/JSX e classes CSS |
| `frontend/src/index.css` | Possui classes auth iniciais | Expandir/refinar estilos |

---

## Estado atual

O CSS em `index.css` já possui estrutura base:
- `.auth-container` — fundo com gradiente escuro
- `.auth-card` — card branco centralizado (max-width 420px)
- `.auth-brand` — logo e subtítulo
- `.auth-input` e `.auth-btn` — inputs e botão com estilos básicos

O que ainda está básico:
- Tipografia sem hierarquia visual clara
- Formulário sem divisão visual entre grupos de campos
- Estado de carregamento apenas via texto no botão
- Sem ícone ou elemento visual que reforce identidade de marca
- Responsividade não testada em tablet

---

## Tabelas impactadas

Nenhuma.

---

## Integrações impactadas

Nenhuma.

---

## Dependências

- Bootstrap 5.3 já instalado ✓
- Lógica de autenticação (TASK-003) mantida intacta

---

## Riscos

| Risco | Probabilidade | Observação |
|---|---|---|
| Quebrar a lógica do formulário ao refatorar JSX | Baixa | Manter handlers, estados e validações intactos |
| Bootstrap conflitar com CSS customizado | Baixa | Usar classes utilitárias do Bootstrap com cautela |

---

## Itens fora do escopo

- Endpoints, JWT, bcrypt, banco de dados
- Novas funcionalidades ou rotas
- Qualquer arquivo fora de `frontend/src/pages/` e `frontend/src/index.css`
