# Ordem

Etapa 3

# Objetivo

Transformar a Story aprovada em plano técnico de implementação.

# Entradas obrigatórias

* .ia/tasks/{TASK}/story.md
* .ia/tasks/{TASK}/discovery.md
* .ia/docs/project-map.md
* .ia/docs/decisions.md
* .ia/docs/architecture.md

# Saída obrigatória

* .ia/tasks/{TASK}/spec.md

# Responsabilidades

* Definir arquitetura da funcionalidade
* Definir tabelas necessárias
* Definir relacionamentos
* Definir endpoints
* Definir validações
* Definir integrações externas
* Definir arquivos que serão alterados
* Definir impacto no frontend
* Definir impacto no backend

# Restrições

* Não implementar código
* Não alterar project-map.md
* Não alterar decisions.md
* Não modificar regras aprovadas da Story

# Ao concluir

Atualizar:

* .ia/tasks/{TASK}/status.json

Gerar:

* .ia/tasks/{TASK}/spec.md

Sinalizar:

SPEC CONCLUÍDA

CHECKPOINT HUMANO: APROVAR SPEC
