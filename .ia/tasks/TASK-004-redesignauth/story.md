# Story — TASK-004 Redesign Auth

## Contexto

As telas de login e cadastro funcionam corretamente mas têm visual básico. Esta task melhora a aparência e a experiência sem alterar nenhuma lógica de autenticação já implementada.

---

## User Stories

### US-01 — Visual moderno e tecnológico

**Como** visitante que acessa o sistema pela primeira vez,
**quero** ver uma tela de login e cadastro com design moderno e sofisticado,
**para que** o sistema transmita profissionalismo e confiança.

**Critérios de aceitação:**

- [ ] Layout não parece um formulário genérico de Bootstrap
- [ ] Identidade visual coerente entre login e cadastro
- [ ] Fundo com elemento visual marcante (gradiente, forma geométrica ou padrão)
- [ ] Tipografia com hierarquia clara: título, subtítulo, labels, texto auxiliar
- [ ] Paleta de cores consistente com sensação tecnológica (não pesado, não escuro demais)

---

### US-02 — Responsividade completa

**Como** usuário acessando pelo celular, tablet ou desktop,
**quero** que as telas se adaptem corretamente ao meu dispositivo,
**para que** o formulário seja legível e utilizável em qualquer tela.

**Critérios de aceitação:**

- [ ] Mobile (< 576px): card ocupa quase toda a largura, campos confortáveis ao toque
- [ ] Tablet (576px–992px): card centralizado com largura adequada
- [ ] Desktop (> 992px): card centralizado, sem esticar demais

---

### US-03 — Formulários mais agradáveis

**Como** usuário preenchendo o formulário,
**quero** que os campos e botões sejam visualmente claros e agradáveis,
**para que** o preenchimento seja fácil e sem ruído visual.

**Critérios de aceitação:**

- [ ] Inputs com bordas suaves e foco claramente destacado
- [ ] Espaçamento consistente entre campos
- [ ] Botão de ação com destaque visual — tamanho, cor e peso adequados
- [ ] Label de cada campo claramente associada ao input

---

### US-04 — Feedback de erro e carregamento

**Como** usuário que cometeu um erro ou aguarda resposta do servidor,
**quero** ver um feedback claro do que está acontecendo,
**para que** eu saiba se devo corrigir algo ou apenas aguardar.

**Critérios de aceitação:**

- [ ] Mensagem de erro visível e legível sem quebrar o layout
- [ ] Botão desabilitado durante o carregamento com indicação visual clara
- [ ] Estado de carregamento não confunde com erro

---

### US-05 — Lógica de autenticação preservada

**Como** sistema,
**quero** que o redesign não altere nenhum comportamento de autenticação,
**para que** login e cadastro continuem funcionando exatamente como antes.

**Critérios de aceitação:**

- [ ] Login com credenciais válidas continua retornando token e redirecionando
- [ ] Login com credenciais inválidas continua exibindo mensagem de erro
- [ ] Cadastro com dados válidos continua criando usuário e redirecionando para `/login`
- [ ] Cadastro com e-mail ou CPF duplicado continua exibindo mensagem de erro
- [ ] Nenhum handler, estado ou chamada à API foi alterado

---

## Regras de negócio

- Nenhuma regra de negócio alterada
- Nenhum endpoint, JWT ou banco modificado
- Apenas arquivos em `frontend/src/pages/` e `frontend/src/index.css`

---

## Definição de concluído

A task estará concluída quando:

1. As telas de login e cadastro tiverem visual moderno e consistente
2. O layout se adaptar corretamente em mobile, tablet e desktop
3. Os estados de erro e carregamento estiverem visualmente claros
4. Login e cadastro continuarem funcionando sem nenhuma alteração de comportamento
