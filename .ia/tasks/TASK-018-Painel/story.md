# Story — TASK-018-Painel

## US-01 — Ver ícones profissionais no painel

**Como** usuário,
**quero** que o painel use ícones visuais no lugar de emojis,
**para que** a interface tenha aparência profissional e consistente.

### Critérios de aceitação

- Os 4 cards do painel usam ícones SVG reais (biblioteca de ícones), não emojis
- A saudação no topo do painel não usa emoji
- Os ícones são legíveis e proporcionais ao tamanho do card
- A aparência geral do painel continua limpa e moderna

---

## US-02 — Acessar o painel pelo header quando logado

**Como** usuário autenticado navegando nas páginas públicas,
**quero** ver meu nome e um atalho para o painel no canto direito do menu,
**para que** eu consiga acessar minha área pessoal sem precisar digitar a URL.

### Critérios de aceitação

- Quando o usuário está logado, o canto direito do nav exibe: `Olá, [nome]` + botão "Meu Painel" + botão "Sair"
- Quando o usuário não está logado, o nav exibe os botões atuais ("Cadastro" + "Entrar")
- Clicar em "Meu Painel" leva para `/painel`
- Clicar em "Sair" encerra a sessão (limpa `localStorage`) e redireciona para `/`
- O comportamento se aplica nas páginas: ViagensPublicas, DetalhesViagem, MinhasReservas e Painel
- O lado esquerdo do nav (logo + LEOTUR) não é alterado

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Detecção de auth no nav | Verificar `localStorage.getItem('token')` para decidir o que exibir no nav |
| Sem componente compartilhado | Cada página mantém seu nav inline — mesma lógica replicada (sem criar `<Navbar>`) |
| Ícones por biblioteca | Usar biblioteca de ícones SVG (não emojis, não Font Awesome via CDN) |
| Sair no nav | Mesma lógica de `handleSair` do Painel: remove token + usuario + navega para `/` |
| Nome no nav | Primeiro nome ou nome completo do `localStorage.usuario.nome` |

---

## Definição de Concluído

- Painel sem emojis — todos os 4 cards usam ícones SVG de biblioteca
- Saudação do painel sem emoji
- Nav de ViagensPublicas, DetalhesViagem, MinhasReservas e Painel detecta auth
- Usuário logado: nav mostra `Olá, [nome]` + "Meu Painel" + "Sair"
- Usuário não logado: nav mantém "Cadastro" + "Entrar" (comportamento atual)
- "Meu Painel" no nav leva para `/painel`
- "Sair" no nav encerra sessão e vai para `/`
