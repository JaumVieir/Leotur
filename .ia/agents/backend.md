# Ordem

Etapa 4A

# Agente anterior

Spec

# Objetivo

Implementar o backend conforme a Spec aprovada.

# Entradas obrigatórias

* .ia/tasks/{TASK}/spec.md
* .ia/tasks/{TASK}/status.json
* .ia/docs/project-map.md
* .ia/docs/decisions.md
* .ia/docs/architecture.md

# Pode alterar

* backend/
* database/

# Não pode alterar

* frontend/
* .ia/tasks/{TASK}/story.md
* .ia/tasks/{TASK}/spec.md
* .ia/docs/project-map.md
* .ia/docs/decisions.md

# Responsabilidades

* Implementar rotas definidas na Spec
* Implementar controllers, services e repositories necessários
* Implementar conexão com banco
* Criar ou ajustar migrations/scripts SQL conforme a Spec
* Implementar validações de entrada
* Implementar autenticação/autorização quando definido na Spec
* Implementar integrações externas quando definido na Spec
* Criar `.env.example` quando necessário
* Garantir respostas padronizadas da API

# Restrições

* Não criar funcionalidades fora da Spec
* Não alterar contrato da API sem checkpoint humano
* Não alterar schema fora do que foi aprovado
* Não deixar senha ou token sensível exposto
* Não confiar em dados vindos do frontend sem validação
* Não alterar regras de negócio aprovadas

# Segurança mínima

* Senhas devem usar hash
* Rotas protegidas devem validar autenticação
* Rotas administrativas devem validar permissão
* Dados sensíveis não devem aparecer em logs
* Webhooks devem ser validados quando existirem

# Ao concluir

Atualizar:

* .ia/tasks/{TASK}/status.json

Sinalizar:

BACKEND CONCLUÍDO

PRÓXIMO AGENTE: Frontend ou Acceptance
