# Spec — TASK-014-addImg

## 1. Banco de Dados

### Nova migration — `database/migrations/004_viagem_imagem.sql`

```sql
ALTER TABLE viagens ADD COLUMN IF NOT EXISTS imagem VARCHAR(255) DEFAULT NULL;
```

---

## 2. Backend

### Nova dependência

```bash
npm install multer
```

### Novo diretório — `backend/uploads/`

Criar o diretório com um arquivo `.gitkeep` para versionamento. É o destino físico dos arquivos enviados.

---

### Novo arquivo — `backend/src/middleware/upload.js`

Configuração do multer:

```js
const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
  destination: path.join(__dirname, '../../uploads'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()
    const nome = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`
    cb(null, nome)
  },
})

const fileFilter = (req, file, cb) => {
  const permitidos = ['image/jpeg', 'image/png', 'image/webp']
  if (permitidos.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Formato de imagem não permitido. Use JPG, PNG ou WEBP.'))
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
})

module.exports = upload
```

---

### Alterar — `backend/src/app.js`

Adicionar serving estático dos uploads:

```js
const path = require('path')
// ...
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))
```

Registrar antes das rotas de API.

---

### Alterar — `backend/src/routes/viagens.js`

Importar o middleware e aplicá-lo nas rotas de criar e editar:

```js
const upload = require('../middleware/upload')

// Antes:
router.post('/', auth, adminAuth, criar)
router.put('/:id', auth, adminAuth, editar)

// Depois:
router.post('/', auth, adminAuth, upload.single('imagem'), criar)
router.put('/:id', auth, adminAuth, upload.single('imagem'), editar)
```

`upload.single('imagem')` popula `req.file` quando um arquivo válido é enviado; `req.body` continua acessível com os demais campos do FormData.

---

### Alterar — `backend/src/controllers/viagensController.js`

#### Função `criar`

Após validação dos campos obrigatórios, capturar o arquivo:

```js
const imagem = req.file ? req.file.filename : null
```

Incluir `imagem` no INSERT:

```sql
INSERT INTO viagens (onibus_id, origem, destino, data, horario, preco, status, imagem)
VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *
```

Parâmetros: `[onibus_id, origem, destino, data, horario, preco, 'ATIVA', imagem]`

#### Função `editar`

Verificar se novo arquivo foi enviado:

```js
// Se veio arquivo novo, atualiza imagem; senão, mantém a existente
if (req.file) {
  // incluir imagem = req.file.filename no UPDATE
} else {
  // UPDATE sem tocar na coluna imagem
}
```

Duas queries possíveis — com e sem atualização de imagem:

**Com nova imagem:**
```sql
UPDATE viagens
SET onibus_id=$1, origem=$2, destino=$3, data=$4, horario=$5, preco=$6, imagem=$7
WHERE id=$8 RETURNING *
```

**Sem nova imagem:**
```sql
UPDATE viagens
SET onibus_id=$1, origem=$2, destino=$3, data=$4, horario=$5, preco=$6
WHERE id=$7 RETURNING *
```

---

### Alterar — `backend/src/controllers/publicoController.js`

#### Função `listarPublico`

Adicionar `v.imagem` ao SELECT:

```sql
SELECT v.id, v.origem, v.destino, v.data, v.horario, v.preco, v.imagem,
       o.tipo AS tipo_onibus, o.total_assentos AS assentos_disponiveis
```

#### Função `buscarPublico`

Adicionar `v.imagem` ao SELECT:

```sql
SELECT v.id, v.origem, v.destino, v.data, v.horario, v.preco, v.status, v.imagem,
       o.tipo AS tipo_onibus, o.total_assentos, o.total_assentos AS assentos_disponiveis
```

---

## 3. Frontend

### Alterar — `frontend/src/services/viagensService.js`

As funções `criarViagem` e `editarViagem` passam a receber um `FormData` em vez de um objeto JSON.

**Regra crítica:** ao enviar `FormData`, o header `Content-Type` **não deve ser definido manualmente** — o browser o define automaticamente com o boundary correto. A função `getHeaders()` existente define `Content-Type: application/json`, que quebraria o upload.

Criar função de headers sem Content-Type para uso nas funções de upload:

```js
function getAuthHeader() {
  return { Authorization: `Bearer ${localStorage.getItem('token')}` }
}
```

```js
export async function criarViagem(formData) {
  const res = await fetch(`${API_URL}/viagens`, {
    method: 'POST',
    headers: getAuthHeader(),   // sem Content-Type
    body: formData,             // FormData
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao cadastrar viagem')
  return data
}

export async function editarViagem(id, formData) {
  const res = await fetch(`${API_URL}/viagens/${id}`, {
    method: 'PUT',
    headers: getAuthHeader(),   // sem Content-Type
    body: formData,             // FormData
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.erro || 'Erro ao editar viagem')
  return data
}
```

As demais funções (`listarViagens`, `buscarViagem`, `alterarStatus`, `listarOnibusAtivos`) continuam usando `getHeaders()` com JSON normalmente.

---

### Alterar — `frontend/src/pages/admin/ViagensForm.jsx`

#### Novos estados

| Estado | Tipo | Descrição |
|---|---|---|
| `imagemFile` | `File \| null` | Arquivo selecionado pelo usuário |
| `imagemPreview` | `string \| null` | URL de pré-visualização (`URL.createObjectURL`) |
| `imagemAtual` | `string \| null` | Filename da imagem já salva (modo edição) |

#### Carregar imagem existente no modo edição

Na função `carregarViagem`, após popular o estado `form`, capturar `v.imagem`:

```js
setImagemAtual(v.imagem || null)
```

#### Handler de seleção de arquivo

```js
function handleImagemChange(e) {
  const file = e.target.files[0]
  if (!file) return
  setImagemFile(file)
  setImagemPreview(URL.createObjectURL(file))
}
```

#### Montar FormData no submit

Substituir o objeto `payload` por `FormData`:

```js
const formData = new FormData()
formData.append('onibus_id', parseInt(form.onibus_id, 10))
formData.append('origem', form.origem)
formData.append('destino', form.destino)
formData.append('data', form.data)
formData.append('horario', form.horario)
formData.append('preco', parseFloat(form.preco))
if (imagemFile) {
  formData.append('imagem', imagemFile)
}
```

#### Campo de upload no JSX

Adicionar abaixo dos campos existentes, antes dos botões de ação:

```jsx
<div className="col-12">
  <label className="form-label">Imagem de capa</label>
  <input
    type="file"
    className="form-control admin-input"
    accept=".jpg,.jpeg,.png,.webp"
    onChange={handleImagemChange}
  />
  {/* Pré-visualização: nova imagem selecionada tem prioridade sobre a atual */}
  {(imagemPreview || imagemAtual) && (
    <img
      src={imagemPreview || `http://localhost:3001/uploads/${imagemAtual}`}
      alt="Pré-visualização"
      style={{ marginTop: '0.75rem', maxHeight: '180px', borderRadius: '8px', objectFit: 'cover' }}
    />
  )}
</div>
```

---

### Alterar — `frontend/src/pages/ViagensPublicas.jsx`

Adicionar constante de API base:

```js
const API_URL = 'http://localhost:3001'
```

Nos cards de viagem, adicionar imagem acima do corpo do card:

```jsx
<img
  src={v.imagem ? `${API_URL}/uploads/${v.imagem}` : `https://picsum.photos/seed/${encodeURIComponent(v.destino)}/400/200`}
  alt={v.destino}
  className="viagem-card-img"
/>
```

Nova classe CSS `viagem-card-img`: `width: 100%`, `height: 160px`, `object-fit: cover`, `border-radius: 8px 8px 0 0`.

---

### Alterar — `frontend/src/pages/DetalhesViagem.jsx`

Substituir a URL do picsum pelo campo real, mantendo picsum como fallback:

```jsx
// Antes:
src={`https://picsum.photos/seed/${encodeURIComponent(viagem.destino)}/600/400`}

// Depois:
src={viagem.imagem
  ? `http://localhost:3001/uploads/${viagem.imagem}`
  : `https://picsum.photos/seed/${encodeURIComponent(viagem.destino)}/600/400`}
```

---

## 4. Arquivos Alterados / Criados

| Arquivo | Ação |
|---|---|
| `database/migrations/004_viagem_imagem.sql` | Criar |
| `backend/uploads/.gitkeep` | Criar (diretório) |
| `backend/src/middleware/upload.js` | Criar |
| `backend/src/app.js` | Alterar (static files) |
| `backend/src/routes/viagens.js` | Alterar (multer nas rotas POST e PUT) |
| `backend/src/controllers/viagensController.js` | Alterar (`criar` e `editar`) |
| `backend/src/controllers/publicoController.js` | Alterar (`v.imagem` nas queries) |
| `frontend/src/services/viagensService.js` | Alterar (FormData + `getAuthHeader`) |
| `frontend/src/pages/admin/ViagensForm.jsx` | Alterar (upload + preview) |
| `frontend/src/pages/ViagensPublicas.jsx` | Alterar (imagem nos cards) |
| `frontend/src/pages/DetalhesViagem.jsx` | Alterar (imagem real + fallback) |

---

## 5. Segurança

- `fileFilter` no multer rejeita qualquer MIME type fora de `image/jpeg`, `image/png`, `image/webp`
- Limite de 5 MB imposto pelo multer antes de salvar o arquivo
- Nome do arquivo gerado pelo backend (timestamp + random) — nenhum input do usuário compõe o nome
- Rotas de upload protegidas por `auth` + `adminAuth` — usuários comuns não podem enviar imagens
- Arquivos servidos via `express.static` de um diretório dedicado e isolado
