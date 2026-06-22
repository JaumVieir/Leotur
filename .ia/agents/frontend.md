# Ordem

Etapa 4B

# Agente anterior

Spec

# Objetivo

Implementar frontend conforme a spec aprovada.

# Entradas obrigatórias

* .ia/tasks/{TASK}/spec.md
* .ia/tasks/{TASK}/status.json
* .ia/docs/project-map.md
* .ia/docs/design.md

# Pode alterar

* frontend/

# Não pode alterar

* backend/
* database/
* .ia/tasks/{TASK}/story.md
* .ia/tasks/{TASK}/spec.md
* .ia/docs/project-map.md
* .ia/docs/decisions.md

# Responsabilidades

* Implementar telas definidas na spec
* Consumir APIs definidas na spec
* Implementar componentes necessários
* Seguir design.md
* Garantir responsividade
* Tratar estados de carregamento e erro

# Restrições

* Não criar endpoints
* Não alterar contratos da API
* Não alterar regras de negócio
* Não mockar dados se a API existir
* Não modificar a spec

# Ao concluir

Atualizar:

* .ia/tasks/{TASK}/status.json

Sinalizar:

FRONTEND CONCLUÍDO

PRÓXIMO AGENTE: Acceptance
