const { Router } = require('express')
const { listarPublico, buscarPublico, sugestoes } = require('../controllers/publicoController')

const router = Router()

router.get('/sugestoes', sugestoes)
router.get('/viagens', listarPublico)
router.get('/viagens/:id', buscarPublico)

module.exports = router
