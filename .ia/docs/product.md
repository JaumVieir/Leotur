# Produto

## Nome

Sistema de Agendamento de Viagens

---

## Objetivo

Permitir que usuários encontrem viagens disponíveis, realizem reservas de assentos e efetuem pagamentos online.

Permitir que administradores gerenciem viagens, reservas, passageiros e indicadores financeiros.

---

# Funcionalidades do Usuário

## Cadastro

O usuário poderá:

* Criar conta
* Atualizar seus dados futuramente
* Realizar login

---

## Login

O usuário poderá:

* Realizar login utilizando e-mail e senha
* Permanecer autenticado através de JWT

---

## Consulta de Viagens

Sem necessidade de login, o usuário poderá:

* Visualizar viagens disponíveis
* Pesquisar viagens
* Ver detalhes da viagem

---

## Detalhes da Viagem

O usuário poderá visualizar:

* Origem
* Destino
* Data
* Horário
* Preço
* Ônibus utilizado
* Quantidade de assentos disponíveis
* Quantidade de assentos ocupados

---

## Reserva

O usuário poderá:

* Selecionar uma viagem
* Informar quantidade de passageiros
* Escolher assentos
* Informar dados dos passageiros
* Confirmar a reserva

---

## Seleção de Assentos

O sistema deverá:

* Exibir layout semelhante a ônibus reais
* Exibir corredor
* Exibir assentos disponíveis
* Exibir assentos ocupados
* Exibir assentos bloqueados
* Exibir assentos selecionados

O usuário não poderá selecionar:

* Assentos ocupados
* Assentos bloqueados pelo administrador

---

## Pagamento

O usuário poderá:

* Realizar pagamento via PIX
* Realizar pagamento via cartão de crédito

Após confirmação do pagamento:

* Reserva será confirmada
* Assentos serão marcados como ocupados

---

## Minhas Viagens

O usuário poderá visualizar:

* Viagens futuras
* Viagens concluídas
* Reservas canceladas
* Reservas estornadas

---

# Funcionalidades do Administrador

## Gestão de Viagens

O administrador poderá:

* Criar viagens
* Editar viagens
* Finalizar viagens
* Cancelar viagens
* Suspender viagens
* Pausar reservas

---

## Cadastro de Viagem

Ao criar uma viagem o administrador deverá informar:

* Origem
* Destino
* Data
* Horário
* Preço
* Ônibus utilizado

---

## Gestão de Assentos

O administrador poderá:

* Bloquear assentos
* Desbloquear assentos
* Visualizar ocupação do ônibus

Assentos bloqueados não poderão ser reservados.

---

## Gestão de Reservas

O administrador poderá:

* Visualizar todas as reservas
* Pesquisar reservas
* Filtrar reservas por:

  * Viagem
  * Data
  * Status
  * Passageiro

---

## Gestão de Passageiros

O administrador poderá visualizar:

* Lista de passageiros confirmados
* Lista de passageiros pendentes
* Lista de passageiros cancelados

---

## Gestão Financeira

O administrador poderá visualizar:

* Receita total
* Receita por viagem
* Taxas do gateway
* Quantidade de reservas
* Quantidade de cancelamentos
* Quantidade de estornos

---

## Dashboard

O dashboard deverá apresentar:

* Viagens ativas
* Viagens finalizadas
* Viagens suspensas
* Receita total
* Receita por período
* Reservas realizadas
* Reservas pagas
* Assentos ocupados
* Assentos disponíveis

Ordenação padrão:

1. Viagens ativas
2. Viagens mais recentes
3. Demais viagens

---

## Estornos

O administrador poderá:

* Estornar pagamentos PIX
* Estornar pagamentos cartão

Todo estorno deverá ser registrado para auditoria.

---

# Regras de Negócio

## Viagens

Status possíveis:

* ATIVA
* PAUSADA
* FINALIZADA
* SUSPENSA
* CANCELADA

---

## Reservas

Status possíveis:

* PENDENTE
* PAGA
* CANCELADA
* ESTORNADA

---

## Exclusão de Viagens

Se a viagem possuir reservas:

* Não poderá ser excluída fisicamente
* Deverá ser marcada como SUSPENSA

A viagem deverá continuar disponível para consulta administrativa.

---

## Assentos

Um assento só poderá pertencer a uma reserva por viagem.

O sistema não poderá permitir dupla reserva.

---

## Pagamentos

A confirmação do pagamento será realizada através de webhook do gateway de pagamento.

---

# Perfis de Usuário

O sistema possuirá dois perfis:

* USER
* ADMIN

O login será único.

O acesso às funcionalidades será definido pelo perfil do usuário.
