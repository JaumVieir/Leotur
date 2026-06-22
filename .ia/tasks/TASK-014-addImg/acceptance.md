# Acceptance — TASK-014-addImg

## US-01 — Selecionar imagem ao cadastrar uma viagem

✓ Campo de upload exibido no formulário (ViagensForm.jsx:191-206)
✓ Aceita apenas JPG/JPEG/PNG/WEBP — `accept` no input + `fileFilter` no multer por MIME type
✓ Limite de 5 MB — `limits: { fileSize: 5 * 1024 * 1024 }` em upload.js
✓ Pré-visualização ao selecionar arquivo — `URL.createObjectURL` em `handleImagemChange`, exibida imediatamente
✓ Imagem enviada junto com os dados no submit — `formData.append('imagem', imagemFile)`
✓ Caminho salvo no banco — INSERT inclui coluna `imagem` com `req.file.filename`
✓ Viagem criada sem imagem quando campo não preenchido — `imagem = req.file ? req.file.filename : null`

## US-02 — Alterar imagem de viagem existente

✓ Campo de upload presente no formulário de edição (mesmo componente, modo edição)
✓ Imagem atual exibida como pré-visualização ao abrir edição — `carregarViagem` chama `setImagemAtual(v.imagem || null)`
✓ Admin pode selecionar nova imagem para substituir a atual
✓ Imagem anterior preservada quando nenhum arquivo novo é enviado — query UPDATE sem coluna `imagem` quando `!req.file`
✓ Nova imagem substitui referência no banco — UPDATE usa `req.file.filename` quando arquivo presente

## US-03 — Imagem na listagem pública

✓ Cards exibem imagem da viagem — `<img src={v.imagem ? API_URL/uploads/... : picsum}>` (ViagensPublicas.jsx:220-226)
✓ Fallback para picsum quando `v.imagem` é null
✓ `publicoController.listarPublico` retorna `v.imagem` no SELECT

## US-04 — Imagem na página de detalhes

✓ Imagem exibida na página de detalhes — DetalhesViagem.jsx:130-137
✓ Fallback para picsum quando `viagem.imagem` é null
✓ Imagem substituída pelo SeletorAssentos quando `mostrarSeletor = true` — fluxo de reserva não afetado
✓ `publicoController.buscarPublico` retorna `v.imagem` no SELECT

## Regras de negócio

✓ Uma imagem por viagem — coluna `VARCHAR(255)` escalar
✓ Formatos validados no backend (fileFilter por MIME + accept no input)
✓ Tamanho máximo 5 MB validado antes de salvar
✓ Nome gerado automaticamente pelo backend — timestamp + random + extensão
✓ Campo nullable — `DEFAULT NULL`, viagem existe sem imagem
✓ Imagem padrão em todos os contextos públicos — fallback picsum
✓ Edição sem nova imagem preserva a existente

## Integração frontend ↔ backend

✓ `criarViagem` e `editarViagem` usam `getAuthHeader()` — sem `Content-Type` manual, browser define boundary do multipart
✓ Demais funções (`listarViagens`, `buscarViagem`, `alterarStatus`, `listarOnibusAtivos`) continuam usando `getHeaders()` com JSON
✓ multer aplicado apenas nas rotas POST e PUT de `/viagens`
✓ `/uploads` servido via `express.static` em app.js

## Resultado

APROVADO — todos os critérios de aceitação atendidos.
