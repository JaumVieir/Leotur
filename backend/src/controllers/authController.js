const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const pool = require('../db')

const BCRYPT_ROUNDS = 10

async function cadastro(req, res) {
  const { nome, email, cpf, nascimento, senha } = req.body

  if (!nome || !email || !cpf || !nascimento || !senha) {
    return res.status(400).json({ erro: 'Todos os campos são obrigatórios' })
  }

  try {
    const hash = await bcrypt.hash(senha, BCRYPT_ROUNDS)
    await pool.query(
      'INSERT INTO usuarios (nome, email, cpf, nascimento, senha, perfil) VALUES ($1, $2, $3, $4, $5, $6)',
      [nome, email, cpf, nascimento, hash, 'USER']
    )
    return res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso' })
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ erro: 'E-mail ou CPF já cadastrado' })
    }
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

async function login(req, res) {
  const { email, senha } = req.body

  if (!email || !senha) {
    return res.status(400).json({ erro: 'E-mail e senha são obrigatórios' })
  }

  try {
    const { rows } = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email])
    const usuario = rows[0]

    if (!usuario) {
      return res.status(401).json({ erro: 'Credenciais inválidas' })
    }

    if (usuario.tentativas_login >= 3) {
      return res.status(403).json({ erro: 'Conta bloqueada por excesso de tentativas. Entre em contato com o suporte.' })
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha)
    if (!senhaValida) {
      await pool.query('UPDATE usuarios SET tentativas_login = tentativas_login + 1 WHERE id = $1', [usuario.id])
      const tentativasRestantes = 2 - usuario.tentativas_login
      if (tentativasRestantes <= 0) {
        return res.status(403).json({ erro: 'Conta bloqueada por excesso de tentativas. Entre em contato com o suporte.' })
      }
      return res.status(401).json({ erro: `Credenciais inválidas. ${tentativasRestantes} tentativa(s) restante(s).` })
    }

    await pool.query('UPDATE usuarios SET tentativas_login = 0 WHERE id = $1', [usuario.id])

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, perfil: usuario.perfil },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    await pool.query('INSERT INTO logs_login (usuario_id) VALUES ($1)', [usuario.id])

    return res.status(200).json({
      token,
      usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil }
    })
  } catch (err) {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

module.exports = { cadastro, login }
