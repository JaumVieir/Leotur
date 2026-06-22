# Story — TASK-014-addImg

## US-01 — Selecionar imagem ao cadastrar uma viagem

**Como** administrador,
**quero** selecionar uma imagem de capa ao cadastrar uma nova viagem,
**para que** a viagem tenha uma identidade visual na listagem pública.

### Critérios de aceitação

- O formulário de cadastro de viagem exibe um campo de upload de imagem
- O campo aceita apenas arquivos nos formatos JPG, JPEG, PNG e WEBP
- O arquivo não pode ultrapassar 5 MB
- Ao selecionar um arquivo válido, uma pré-visualização da imagem é exibida antes do envio
- Ao submeter o formulário, a imagem é enviada junto com os demais dados
- O caminho da imagem é salvo no banco de dados vinculado à viagem criada
- Se nenhuma imagem for selecionada, a viagem é criada normalmente sem imagem

---

## US-02 — Alterar a imagem de uma viagem existente

**Como** administrador,
**quero** substituir ou adicionar uma imagem ao editar uma viagem existente,
**para que** eu possa corrigir ou atualizar a imagem de capa sem recriar a viagem.

### Critérios de aceitação

- O formulário de edição exibe o campo de upload de imagem
- Se a viagem já possui imagem, ela é exibida como pré-visualização ao abrir o formulário
- O administrador pode selecionar uma nova imagem para substituir a atual
- Se nenhuma nova imagem for selecionada, a imagem existente é mantida sem alteração
- A nova imagem, quando enviada, substitui a referência anterior no banco de dados

---

## US-03 — Ver imagem na listagem pública de viagens

**Como** usuário,
**quero** ver a imagem de capa de cada viagem na listagem,
**para que** eu identifique visualmente as opções disponíveis.

### Critérios de aceitação

- Cada card de viagem exibe sua imagem de capa
- Se a viagem não possui imagem cadastrada, uma imagem padrão é exibida no lugar

---

## US-04 — Ver imagem na página de detalhes da viagem

**Como** usuário,
**quero** ver a imagem de capa na página de detalhes da viagem,
**para que** eu tenha uma referência visual da viagem antes de reservar.

### Critérios de aceitação

- A página de detalhes exibe a imagem de capa da viagem
- Se a viagem não possui imagem, uma imagem padrão é exibida
- A imagem não interfere no fluxo de seleção de assentos

---

## Regras de Negócio

| Regra | Detalhe |
|---|---|
| Uma imagem por viagem | Cada viagem possui no máximo uma imagem principal |
| Formatos permitidos | JPG, JPEG, PNG, WEBP |
| Tamanho máximo | 5 MB por arquivo |
| Nome gerado pelo sistema | O nome do arquivo é gerado automaticamente pelo backend para evitar conflitos |
| Imagem opcional | A viagem pode existir sem imagem — campo nullable |
| Imagem padrão | Quando não há imagem, exibe fallback visual (imagem padrão ou placeholder) |
| Edição sem nova imagem | Se o admin não enviar nova imagem ao editar, a imagem anterior é preservada |

---

## Definição de Concluído

- Formulário de viagem (criar e editar) possui campo de upload com pré-visualização
- Upload válido persiste o caminho da imagem no banco
- Imagem exibida nos cards da listagem pública
- Imagem exibida na página de detalhes
- Viagens sem imagem exibem fallback em todos os contextos
- Formatos e tamanho validados no backend antes de salvar
