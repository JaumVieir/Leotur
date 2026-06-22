# Story — TASK-015-addlogo

## US-01 — Ver a logo no menu de navegação público

**Como** visitante ou usuário,
**quero** ver a logo da Leotur no menu de navegação,
**para que** eu identifique a marca ao navegar pelo site.

### Critérios de aceitação

- A logo aparece no canto esquerdo do menu de navegação em todas as páginas públicas (listagem de viagens, detalhes da viagem, minhas reservas)
- A logo é clicável e redireciona para a página inicial (`/`)
- A logo não fica distorcida nem cortada
- O restante do menu (botões de Cadastro, Entrar, Ver viagens etc.) permanece inalterado e funcional
- Em telas menores, a logo se adapta ao espaço disponível sem quebrar o layout do menu

---

## US-02 — Ver a logo no painel lateral do Login

**Como** visitante,
**quero** ver a logo da Leotur no painel lateral esquerdo da tela de login,
**para que** eu reconheça a plataforma antes de autenticar.

### Critérios de aceitação

- A logo aparece no painel lateral esquerdo da tela de Login (`.auth-panel-brand`)
- A logo não fica distorcida nem cortada
- O formulário de login permanece no lado direito sem alterações de funcionamento
- Em telas menores onde o painel lateral é ocultado, a logo não interfere na usabilidade do formulário

---

## US-03 — Ver a logo no painel lateral do Cadastro

**Como** visitante,
**quero** ver a logo da Leotur no painel lateral esquerdo da tela de cadastro,
**para que** eu reconheça a plataforma ao criar minha conta.

### Critérios de aceitação

- A logo aparece no painel lateral esquerdo da tela de Cadastro (`.auth-panel-brand`)
- A logo não fica distorcida nem cortada
- O formulário de cadastro permanece no lado direito sem alterações de funcionamento
- O comportamento responsivo do painel é preservado

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Arquivo de logo | Usar `frontend/src/assets/images/Login.png` — arquivo já existente no projeto |
| Logo no nav clicável | No menu de navegação, a logo deve ser envolvida por um link para `/` |
| Lógica inalterada | Login, Cadastro e navegação continuam funcionando exatamente como antes |
| Sem refatoração | Não criar componente `<Navbar>` compartilhado — cada página mantém seu nav inline |
| Sem alteração admin | Páginas administrativas não recebem logo nesta task |

---

## Definição de Concluído

- Logo visível no menu de todas as páginas públicas (ViagensPublicas, DetalhesViagem, MinhasReservas)
- Logo clicável no nav redireciona para `/`
- Logo visível no painel lateral de Login e Cadastro
- Imagem proporcional, sem distorção nem corte indevido
- Layout responsivo preservado em todas as telas
- Formulários e navegação funcionando normalmente
