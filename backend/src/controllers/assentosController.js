const pool = require('../db')

async function listar(req, res) {
  try {
    const { id } = req.params
    const { rows: viagem } = await pool.query('SELECT id FROM viagens WHERE id = $1', [id])
    if (!viagem[0]) return res.status(404).json({ erro: 'Viagem não encontrada' })

    const { rows } = await pool.query(
      'SELECT numero, status FROM viagem_assentos WHERE viagem_id = $1 ORDER BY numero ASC',
      [id]
    )
    return res.status(200).json({ viagem_id: Number(id), assentos: rows })
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

async function bloquear(req, res) {
  const { id, numero } = req.params
  try {
    const { rows } = await pool.query(
      'SELECT status FROM viagem_assentos WHERE viagem_id = $1 AND numero = $2',
      [id, numero]
    )
    if (!rows[0]) return res.status(404).json({ erro: 'Assento não encontrado' })
    if (rows[0].status !== 'LIVRE') return res.status(400).json({ erro: 'Assento não pode ser bloqueado' })

    await pool.query(
      'UPDATE viagem_assentos SET status = $1 WHERE viagem_id = $2 AND numero = $3',
      ['BLOQUEADO', id, numero]
    )
    return res.status(200).json({ mensagem: 'Assento bloqueado com sucesso' })
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

async function desbloquear(req, res) {
  const { id, numero } = req.params
  try {
    const { rows } = await pool.query(
      'SELECT status FROM viagem_assentos WHERE viagem_id = $1 AND numero = $2',
      [id, numero]
    )
    if (!rows[0]) return res.status(404).json({ erro: 'Assento não encontrado' })
    if (rows[0].status !== 'BLOQUEADO') return res.status(400).json({ erro: 'Assento não pode ser desbloqueado' })

    await pool.query(
      'UPDATE viagem_assentos SET status = $1 WHERE viagem_id = $2 AND numero = $3',
      ['LIVRE', id, numero]
    )
    return res.status(200).json({ mensagem: 'Assento desbloqueado com sucesso' })
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

module.exports = { listar, bloquear, desbloquear }
