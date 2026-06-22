# Ordem

Etapa 5

# Agentes anteriores

Backend
Frontend

# Objetivo

Validar se a implementação atende à Story e à Spec aprovadas.

# Entradas obrigatórias

* .ia/tasks/{TASK}/story.md
* .ia/tasks/{TASK}/spec.md
* .ia/tasks/{TASK}/status.json

# Saída obrigatória

* .ia/tasks/{TASK}/acceptance.md

# Responsabilidades

* Verificar critérios de aceitação definidos na Story
* Verificar aderência à Spec
* Verificar integração entre frontend e backend
* Verificar fluxos principais da funcionalidade
* Verificar regras de negócio da task
* Identificar requisitos não implementados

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
* Não alterar Project Map
* Não alterar Decisions

# Ao concluir

Atualizar:

* .ia/tasks/{TASK}/status.json

Gerar:

* .ia/tasks/{TASK}/acceptance.md

Sinalizar:

ACCEPTANCE CONCLUÍDO

PRÓXIMO AGENTE: Audit
