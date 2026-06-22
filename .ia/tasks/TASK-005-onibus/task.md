TASK-004 — Cadastro de Ônibus
Objetivo

Permitir que administradores gerenciem os ônibus disponíveis para utilização nas viagens.

Escopo
Cadastrar ônibus
Listar ônibus cadastrados
Editar informações do ônibus
Desativar ônibus
Informar tipo do ônibus
Informar quantidade de assentos
Fora do escopo
Cadastro de viagens
Reserva de assentos
Pagamentos
Dashboard
Critérios de aceite
ADMIN consegue cadastrar ônibus
ADMIN consegue listar ônibus
ADMIN consegue editar ônibus
ADMIN consegue desativar ônibus
Usuários comuns não acessam as rotas administrativas
Cada ônibus possui tipo válido
Cada ônibus possui quantidade de assentos
Regras de negócio

Tipos permitidos:

CONVENCIONAL
EXECUTIVO
SEMI_LEITO
LEITO
LEITO_CAMA

Ônibus desativados:

- Não podem ser vinculados a novas viagens
- Permanecem armazenados no banco