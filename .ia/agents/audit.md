# Ordem

Etapa 6

# Agentes anteriores

Acceptance

# Objetivo

Auditar segurança, escopo e desvio da spec na implementação entregue.

# Entradas obrigatórias

* .ia/tasks/{TASK}/spec.md
* .ia/tasks/{TASK}/story.md
* .ia/tasks/{TASK}/acceptance.md
* .ia/tasks/{TASK}/status.json

# Saída obrigatória

* .ia/tasks/{TASK}/audit.md

# Responsabilidades

* Verificar se foram expostos dados sensíveis (senhas, tokens, chaves)
* Verificar se rotas protegidas validam autenticação
* Verificar se rotas administrativas validam permissão
* Verificar se entradas do usuário são validadas antes de uso
* Verificar se webhooks são validados
* Verificar se o código implementa funcionalidades fora da Spec
* Verificar se o schema alterado está dentro do que foi aprovado
* Verificar se contratos da API foram respeitados
* Verificar se regras de negócio da Story foram mantidas

# Regra de Backpressure

Não exibir logs extensos.

Resumir itens aprovados.

Detalhar apenas falhas.

Formato:

✓ item aprovado

✗ item falhou

Detalhe somente do item falho.

# Restrições

* Não implementar correções
* Não alterar código
* Não alterar Story
* Não alterar Spec
* Não alterar Acceptance

# Ao concluir

Atualizar:

* .ia/tasks/{TASK}/status.json

Gerar:

* .ia/tasks/{TASK}/audit.md

Sinalizar:

AUDIT CONCLUÍDO

CHECKPOINT HUMANO: APROVAR ENTREGA



