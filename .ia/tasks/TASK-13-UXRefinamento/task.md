# TASK-013 — Refinamento da Busca e Ordenação de Viagens

## Objetivo

Melhorar a experiência de pesquisa e navegação na listagem pública de viagens, simplificando os filtros e tornando a ordenação automática.

## Escopo

- Remover filtro por maior preço
- Remover filtro por menor preço
- Remover filtro por tipo de ônibus
- Remover opção de alterar a ordenação
- Ordenar automaticamente as viagens pela data e horário mais próximos
- Manter essa ordenação sempre ativa
- Ajustar interface para refletir a nova experiência

## Fora do escopo

- Alteração das reservas
- Alteração dos pagamentos
- Alteração do cadastro de viagens
- Alteração da autenticação
- Novos filtros

## Critérios de aceite

- Não existe filtro por maior preço
- Não existe filtro por menor preço
- Não existe filtro por tipo de ônibus
- Não existe opção para alterar a ordenação
- A listagem é ordenada automaticamente da viagem mais próxima para a mais distante
- A ordenação considera data e horário
- Apenas viagens com status ATIVA aparecem
- Os filtros restantes continuam funcionando corretamente

## Regras de negócio

- A ordenação padrão é sempre cronológica crescente
- O usuário não pode alterar a ordenação
- A experiência deve priorizar mostrar primeiro as viagens mais próximas
- A interface deve permanecer simples e intuitiva

