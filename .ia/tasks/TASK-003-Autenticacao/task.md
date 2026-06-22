# TASK-003 — Autenticação

## Objetivo

Implementar cadastro e login de usuários no sistema LeoTur.

## Escopo

- Criar cadastro de usuário
- Criar login por e-mail e senha
- Gerar token JWT no login
- Salvar senha com bcrypt
- Validar credenciais do usuário
- Criar autenticação base para futuras rotas protegidas

## Fora do escopo

- Recuperação de senha
- Dashboard administrativo
- Permissões avançadas
- Redirecionamento por perfil

## Critérios de aceite

- Usuário consegue se cadastrar
- Usuário consegue fazer login
- Senha não é salva em texto puro
- Login retorna token JWT
- Login falha com senha incorreta
- Login falha com e-mail não cadastrado
- Backend possui middleware básico de autenticação
- Login deve ser registrado no banco