# Discovery — TASK-014-addImg

## Objetivo

Permitir que o administrador faça upload de uma imagem de capa ao criar ou editar uma viagem. A imagem deve ser armazenada no servidor e exibida na listagem pública e na página de detalhes.

---

## Estado Atual

| Ponto | Estado atual |
|---|---|
| Imagem na listagem pública | Não existe — cards sem imagem |
| Imagem nos detalhes da viagem | Usa `https://picsum.photos/seed/{destino}/600/400` como placeholder |
| Coluna `imagem` em `viagens` | Não existe |
| Upload no formulário de viagem | Não existe — form envia JSON puro |
| `viagensService.js` | Usa `Content-Type: application/json` — incompatível com upload de arquivo |
| `multer` no backend | Não instalado |
| Servir arquivos estáticos | Não configurado |

---

## Módulos Impactados

### Database

| Tabela | O que muda |
|---|---|
| `viagens` | Nova coluna `imagem VARCHAR(255) DEFAULT NULL` via migration |

### Backend

| Módulo | Situação | O que muda |
|---|---|---|
| `backend/src/app.js` | Alterar | Registrar serving de arquivos estáticos em `/uploads` |
| `backend/src/controllers/viagensController.js` | Alterar | `criar` e `editar` processam arquivo via `multer`; salvar `req.file.filename` na coluna `imagem` |
| `backend/src/controllers/publicoController.js` | Alterar | `listarPublico` e `buscarPublico` passam a retornar o campo `imagem` |
| `backend/uploads/` | Criar (diretório) | Destino dos arquivos enviados |
| `package.json` (backend) | Alterar | Adicionar dependência `multer` |

### Frontend

| Módulo | Situação | O que muda |
|---|---|---|
| `frontend/src/pages/admin/ViagensForm.jsx` | Alterar | Adicionar campo de upload com pré-visualização; enviar `FormData` em vez de JSON |
| `frontend/src/services/viagensService.js` | Alterar | `criarViagem` e `editarViagem` passam a enviar `FormData` (sem `Content-Type` manual) |
| `frontend/src/pages/ViagensPublicas.jsx` | Alterar | Exibir imagem nos cards de viagem; fallback para imagem padrão |
| `frontend/src/pages/DetalhesViagem.jsx` | Alterar | Substituir picsum por `viagem.imagem`; fallback para picsum ou imagem padrão |

---

## Dependência Externa

| Pacote | Uso |
|---|---|
| `multer` | Middleware Node.js para `multipart/form-data` — processa e salva arquivo no servidor |

---

## Decisões a tomar na Spec

| Ponto | Opções |
|---|---|
| **Armazenamento** | Filesystem local em `backend/uploads/` (sem CDN — conforme fora do escopo) |
| **Nome do arquivo** | Gerado automaticamente com UUID ou timestamp para evitar conflitos |
| **Imagem padrão** | Manter picsum como fallback quando `viagem.imagem` for null — ou usar imagem local fixa |
| **URL servida** | `http://localhost:3001/uploads/{filename}` via `express.static` |
| **Editar sem nova imagem** | Se o admin não selecionar nova imagem ao editar, a imagem existente deve ser mantida |

---

## Riscos

| Risco | Descrição |
|---|---|
| **Mudança de Content-Type** | `criarViagem` e `editarViagem` atualmente enviam JSON; ao mudar para FormData, o header `Content-Type` não deve ser definido manualmente — o browser o define com o boundary correto. Se `getHeaders()` de `viagensService.js` mantiver `Content-Type: application/json`, o upload vai falhar |
| **Edição sem imagem** | `multer` não popula `req.file` se nenhum arquivo for enviado. O controller de edição precisa verificar `req.file` antes de tentar salvar o caminho |
| **Campos do form em FormData** | `ViagensForm.jsx` atualmente lê `onibus_id`, `preco` etc. como strings do estado — ao montar o FormData, os campos numéricos precisam ser incluídos corretamente |
| **Arquivos órfãos** | Se uma viagem for editada com nova imagem, o arquivo anterior fica no disco — exclusão automática está fora do escopo, mas deve ser documentada como limitação |
| **Consultas públicas** | `publicoController.listarPublico` e `buscarPublico` não retornam `imagem` atualmente — precisam incluir o campo para o frontend exibir |

---

## Fora do Escopo

- Galeria de imagens / múltiplas imagens
- Edição/recorte da imagem
- Compressão avançada
- CDN / armazenamento em nuvem
- Exclusão automática de arquivos anteriores
