# Spec — TASK-008-detalhesviagem

## 1. Banco de Dados

Nenhuma migration necessária. Tabelas `viagens` e `onibus` já possuem todos os campos exigidos.

---

## 2. Backend

### Alterar — `backend/src/controllers/publicoController.js`

Adicionar função `buscarPublico`:

- Busca viagem por ID via JOIN com `onibus`
- Retorna 404 se não encontrada
- Retorna todos os campos necessários incluindo `status`

### Alterar — `backend/src/routes/publico.js`

Adicionar rota:

```
GET /publico/viagens/:id → buscarPublico
```

Sem middleware de autenticação.

---

## 3. Endpoint

### GET /publico/viagens/:id

**Autenticação:** nenhuma

**Response 200:**
```json
{
  "id": 1,
  "origem": "São Paulo",
  "destino": "Rio de Janeiro",
  "data": "2026-07-10",
  "horario": "08:00:00",
  "preco": "150.00",
  "status": "ATIVA",
  "tipo_onibus": "EXECUTIVO",
  "total_assentos": 42,
  "assentos_disponiveis": 42
}
```

**Campos retornados:**

| Campo | Fonte |
|---|---|
| id | viagens.id |
| origem | viagens.origem |
| destino | viagens.destino |
| data | viagens.data |
| horario | viagens.horario |
| preco | viagens.preco |
| status | viagens.status |
| tipo_onibus | onibus.tipo |
| total_assentos | onibus.total_assentos |
| assentos_disponiveis | onibus.total_assentos (temporário) |

**Response 404:** `{ "erro": "Viagem não encontrada" }`

**Campos não retornados:** dados internos do ônibus (placa, marca, modelo, identificador, onibus_id).

---

## 4. Frontend

### Nova página — `frontend/src/pages/DetalhesViagem.jsx`

- Acessível em `/viagens/:id` sem autenticação
- Ao montar, chama `GET /publico/viagens/:id` com o `id` da URL
- Exibe todos os campos especificados
- **Foto do destino:** imagem gerada via `picsum.photos` com seed baseada no nome do destino (`/seed/{destino}/600/400`), exibida ao lado esquerdo do card de informações. Imagem consistente por destino; não requer coluna de URL no banco.
- **Layout corpo:** grid 3 colunas — foto | card de informações | card de reserva
- **Botão "Reservar":**
  - Habilitado quando `status === 'ATIVA'`
  - Desabilitado com texto explicativo quando status ≠ ATIVA
  - Mensagem por status:
    - PAUSADA → "Reservas pausadas temporariamente"
    - SUSPENSA → "Viagem suspensa"
    - CANCELADA → "Viagem cancelada"
    - FINALIZADA → "Viagem encerrada"
- **Página de erro:** se API retornar 404, exibe mensagem amigável + botão "Ver outras viagens" → `/viagens`
- Layout responsivo

### Alterar — `frontend/src/services/publicoService.js`

Adicionar função:

```js
export async function buscarViagem(id) // GET /publico/viagens/:id
```

### Alterar — `frontend/src/App.jsx`

Adicionar rota pública:

```
/viagens/:id → DetalhesViagem
```

### Alterar — `frontend/src/pages/ViagensPublicas.jsx`

Adicionar link "Ver detalhes" no rodapé de cada card, navegando para `/viagens/:id`.

---

## 5. Arquivos Alterados / Criados

| Arquivo | Ação |
|---|---|
| `backend/src/controllers/publicoController.js` | Alterar (nova função) |
| `backend/src/routes/publico.js` | Alterar (nova rota) |
| `frontend/src/pages/DetalhesViagem.jsx` | Criar |
| `frontend/src/pages/ViagensPublicas.jsx` | Alterar (link "Ver detalhes" nos cards) |
| `frontend/src/services/publicoService.js` | Alterar (nova função) |
| `frontend/src/App.jsx` | Alterar |

---

## 6. Segurança

- Rota pública intencional — sem auth, documentado
- ID da URL usado em query parametrizada — sem SQL injection
- Campos internos do ônibus não retornados
- Erro 404 genérico — não revela estrutura interna
