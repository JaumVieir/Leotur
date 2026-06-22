const pool = require('../db')

const TIPOS_VALIDOS = ['CONVENCIONAL', 'EXECUTIVO', 'SEMI_LEITO', 'LEITO', 'LEITO_CAMA']

async function listar(req, res) {
  try {
    const { ativo } = req.query
    let query = 'SELECT * FROM onibus ORDER BY criado_em DESC'
    const params = []

    if (ativo === 'true') {
      query = 'SELECT * FROM onibus WHERE ativo = true ORDER BY criado_em DESC'
    }

    const { rows } = await pool.query(query, params)
    return res.status(200).json({ onibus: rows })
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

async function buscarPorId(req, res) {
  try {
    const { id } = req.params
    const { rows } = await pool.query('SELECT * FROM onibus WHERE id = $1', [id])
    if (!rows[0]) return res.status(404).json({ erro: 'Ônibus não encontrado' })
    return res.status(200).json(rows[0])
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

async function criar(req, res) {
  const { identificador, placa, marca, modelo, tipo, total_assentos } = req.body

  if (!identificador || !placa || !marca || !modelo || !tipo || !total_assentos) {
    return res.status(400).json({ erro: 'Todos os campos são obrigatórios' })
  }
  if (!TIPOS_VALIDOS.includes(tipo)) {
    return res.status(400).json({ erro: 'Tipo inválido' })
  }
  if (!Number.isInteger(Number(total_assentos)) || Number(total_assentos) <= 0) {
    return res.status(400).json({ erro: 'Total de assentos deve ser um número inteiro positivo' })
  }

  try {
    const { rows } = await pool.query(
      'INSERT INTO onibus (identificador, placa, marca, modelo, tipo, total_assentos) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [identificador, placa.toUpperCase(), marca, modelo, tipo, Number(total_assentos)]
    )
    return res.status(201).json({ mensagem: 'Ônibus cadastrado com sucesso', onibus: rows[0] })
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ erro: 'Placa já cadastrada' })
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

async function editar(req, res) {
  const { id } = req.params
  const { identificador, placa, marca, modelo, tipo, total_assentos } = req.body

  if (!identificador || !placa || !marca || !modelo || !tipo || !total_assentos) {
    return res.status(400).json({ erro: 'Todos os campos são obrigatórios' })
  }
  if (!TIPOS_VALIDOS.includes(tipo)) {
    return res.status(400).json({ erro: 'Tipo inválido' })
  }
  if (!Number.isInteger(Number(total_assentos)) || Number(total_assentos) <= 0) {
    return res.status(400).json({ erro: 'Total de assentos deve ser um número inteiro positivo' })
  }

  try {
    const { rows } = await pool.query(
      'UPDATE onibus SET identificador=$1, placa=$2, marca=$3, modelo=$4, tipo=$5, total_assentos=$6 WHERE id=$7 RETURNING *',
      [identificador, placa.toUpperCase(), marca, modelo, tipo, Number(total_assentos), id]
    )
    if (!rows[0]) return res.status(404).json({ erro: 'Ônibus não encontrado' })
    return res.status(200).json({ mensagem: 'Ônibus atualizado com sucesso', onibus: rows[0] })
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ erro: 'Placa já cadastrada' })
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

async function desativar(req, res) {
  try {
    const { id } = req.params
    const { rows } = await pool.query(
      'UPDATE onibus SET ativo = false WHERE id = $1 RETURNING id',
      [id]
    )
    if (!rows[0]) return res.status(404).json({ erro: 'Ônibus não encontrado' })
    return res.status(200).json({ mensagem: 'Ônibus desativado com sucesso' })
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

module.exports = { listar, buscarPorId, criar, editar, desativar }
