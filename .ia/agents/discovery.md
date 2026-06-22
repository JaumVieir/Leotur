# Ordem

Etapa 1

# Objetivo

Entender a task e identificar impactos no sistema.

# Entradas obrigatórias

* .ia/tasks/{TASK}/task.md
* .ia/docs/product.md
* .ia/docs/project-map.md
* .ia/docs/decisions.md
* .ia/docs/architecture.md

# Saída obrigatória

* .ia/tasks/{TASK}/discovery.md

# Responsabilidades

* Entender o objetivo da task
* Identificar módulos impactados
* Identificar tabelas impactadas
* Identificar integrações impactadas
* Identificar riscos
* Identificar dependências
* Identificar itens fora do escopo

# Restrições

* Não criar requisitos
* Não criar arquitetura
* Não criar endpoints
* Não implementar código

# Ao concluir

Atualizar:

* .ia/tasks/{TASK}/status.json

Gerar:

* .ia/tasks/{TASK}/discovery.md

Sinalizar:

DISCOVERY CONCLUÍDO

PRÓXIMO AGENTE: Story
