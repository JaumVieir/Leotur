const pool = require('../db')

async function criar(req, res) {
  const { viagem_id, assentos } = req.body
  const usuarioId = req.usuario.id

  if (!viagem_id || !Number.isInteger(Number(viagem_id)) || Number(viagem_id) <= 0) {
    return res.status(400).json({ erro: 'Dados inválidos' })
  }
  if (!Array.isArray(assentos) || assentos.length === 0) {
    return res.status(400).json({ erro: 'Dados inválidos' })
  }
  const assentosNums = assentos.map(n => parseInt(n))
  if (assentosNums.some(n => isNaN(n) || n <= 0)) {
    return res.status(400).json({ erro: 'Dados inválidos' })
  }

  const client = await pool.connect()
  try {
    await client.query('BEGIN')

    const { rows: viagemRows } = await client.query(
      'SELECT id, status, preco FROM viagens WHERE id = $1 FOR UPDATE',
      [viagem_id]
    )
    if (!viagemRows[0]) {
      await client.query('ROLLBACK')
      return res.status(404).json({ erro: 'Viagem não encontrada' })
    }
    if (viagemRows[0].status !== 'ATIVA') {
      await client.query('ROLLBACK')
      return res.status(400).json({ erro: 'Viagem não está ativa' })
    }

    const { rows: assentosRows } = await client.query(
      'SELECT numero, status FROM viagem_assentos WHERE viagem_id = $1 AND numero = ANY($2) FOR UPDATE',
      [viagem_id, assentosNums]
    )
    if (
      assentosRows.length !== assentosNums.length ||
      assentosRows.some(a => a.status !== 'LIVRE')
    ) {
      await client.query('ROLLBACK')
      return res.status(409).json({ erro: 'Um ou mais assentos não estão disponíveis' })
    }

    const preco = Number(viagemRows[0].preco)
    const valorTotal = preco * assentosNums.length

    const { rows: reservaRows } = await client.query(
      `INSERT INTO reservas (usuario_id, viagem_id, status, total_passageiros, valor_total)
       VALUES ($1, $2, 'PENDENTE', $3, $4) RETURNING id, status, total_passageiros, valor_total`,
      [usuarioId, viagem_id, assentosNums.length, valorTotal]
    )
    const reservaId = reservaRows[0].id

    const placeholders = assentosNums.map((_, i) => `($1, $${i + 2})`).join(', ')
    await client.query(
      `INSERT INTO reserva_assentos (reserva_id, numero) VALUES ${placeholders}`,
      [reservaId, ...assentosNums]
    )

    await client.query(
      'UPDATE viagem_assentos SET status = $1 WHERE viagem_id = $2 AND numero = ANY($3)',
      ['RESERVADO', viagem_id, assentosNums]
    )

    await client.query('COMMIT')
    return res.status(201).json(reservaRows[0])
  } catch {
    await client.query('ROLLBACK')
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  } finally {
    client.release()
  }
}

async function listarMinhas(req, res) {
  const usuarioId = req.usuario.id
  try {
    const { rows } = await pool.query(
      `SELECT
         r.id,
         r.status,
         r.total_passageiros,
         r.valor_total,
         r.criado_em,
         v.origem,
         v.destino,
         v.data,
         v.horario,
         o.tipo AS tipo_onibus,
         ARRAY_AGG(ra.numero ORDER BY ra.numero) AS assentos
       FROM reservas r
       JOIN viagens v ON v.id = r.viagem_id
       JOIN onibus o ON o.id = v.onibus_id
       JOIN reserva_assentos ra ON ra.reserva_id = r.id
       WHERE r.usuario_id = $1
       GROUP BY r.id, v.origem, v.destino, v.data, v.horario, o.tipo
       ORDER BY r.criado_em DESC`,
      [usuarioId]
    )
    return res.status(200).json({ reservas: rows })
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

module.exports = { criar, listarMinhas }
