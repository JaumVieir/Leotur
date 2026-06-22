# TASK-012 — Ajustar Home para Listagem Pública de Viagens

## Objetivo

Alterar a página inicial do sistema para que a Home seja a página pública de viagens disponíveis, e não a tela de cadastro/login.

## Escopo

- A rota inicial `/` deve exibir viagens disponíveis
- A página deve ser pública, sem exigir login
- Login e cadastro devem ficar acessíveis por botões/links no header
- Origem e destino devem permitir digitação livre
- Ao clicar nos campos de origem/destino, o sistema deve sugerir opções existentes com base nas viagens disponíveis
- Sugestões devem vir apenas de viagens disponíveis/ativas
- Usuário pode selecionar uma sugestão ou digitar manualmente
- Filtros devem atualizar a listagem de viagens

## Fora do escopo

- Criar reserva
- Escolher assentos
- Pagamento
- Alterar autenticação
- Alterar cadastro

## Critérios de aceite

- A rota `/` abre a listagem pública de viagens
- Usuário não logado consegue ver viagens disponíveis
- Usuário não é enviado automaticamente para cadastro/login
- Header possui acesso para Login e Cadastro
- Campo origem aceita digitação manual
- Campo destino aceita digitação manual
- Ao focar/clicar no campo origem, aparecem sugestões de origens existentes em viagens ativas
- Ao focar/clicar no campo destino, aparecem sugestões de destinos existentes em viagens ativas
- Selecionar sugestão preenche o campo
- Digitar texto filtra as sugestões
- Aplicar filtros atualiza a lista de viagens
- Viagens pausadas, suspensas, canceladas ou finalizadas não aparecem

## Regras de negócio

- A Home é pública
- Apenas viagens com status `ATIVA` devem aparecer na listagem pública
- As sugestões de origem/destino devem considerar apenas viagens disponíveis
- Login só deve ser exigido quando o usuário tentar reservar

## Agentes

- Discovery
- Story
- Spec
- Backend
- Frontend
- Acceptance
- Audit