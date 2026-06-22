function adminAuth(req, res, next) {
  if (req.usuario.perfil !== 'ADMIN') {
    return res.status(403).json({ erro: 'Acesso restrito a administradores' })
  }
  next()
}

module.exports = adminAuth
