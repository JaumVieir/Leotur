const { Router } = require('express')
const auth = require('../middleware/auth')
const { criar, listarMinhas } = require('../controllers/reservasController')

const router = Router()

router.post('/', auth, criar)
router.get('/minhas', auth, listarMinhas)

module.exports = router
