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
  limits: { fileSize: 5 * 1024 * 1024 },
})

module.exports = upload
