const { Router } = require('express')
const auth = require('../middleware/auth')
const adminAuth = require('../middleware/adminAuth')
const upload = require('../middleware/upload')
const { listar, buscarPorId, criar, editar, alterarStatus } = require('../controllers/viagensController')
const { listar: listarAssentos, bloquear, desbloquear } = require('../controllers/assentosController')

const router = Router()

router.get('/', auth, adminAuth, listar)
router.get('/:id', auth, adminAuth, buscarPorId)
router.post('/', auth, adminAuth, upload.single('imagem'), criar)
router.put('/:id', auth, adminAuth, upload.single('imagem'), editar)
router.patch('/:id/status', auth, adminAuth, alterarStatus)

router.get('/:id/assentos', listarAssentos)
router.patch('/:id/assentos/:numero/bloquear', auth, adminAuth, bloquear)
router.patch('/:id/assentos/:numero/desbloquear', auth, adminAuth, desbloquear)

module.exports = router
