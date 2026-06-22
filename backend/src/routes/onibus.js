const { Router } = require('express')
const auth = require('../middleware/auth')
const adminAuth = require('../middleware/adminAuth')
const { listar, buscarPorId, criar, editar, desativar } = require('../controllers/onibusController')

const router = Router()

router.use(auth, adminAuth)

router.get('/', listar)
router.get('/:id', buscarPorId)
router.post('/', criar)
router.put('/:id', editar)
router.patch('/:id/desativar', desativar)

module.exports = router
