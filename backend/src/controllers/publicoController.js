const pool = require('../db')

async function listarPublico(req, res) {
  const { origem, destino, data_de } = req.query

  const conditions = ['v.status = $1']
  const params = ['ATIVA']

  if (origem) {
    params.push(`%${origem}%`)
    conditions.push(`v.origem ILIKE $${params.length}`)
  }
  if (destino) {
    params.push(`%${destino}%`)
    conditions.push(`v.destino ILIKE $${params.length}`)
  }
  if (data_de) {
    params.push(data_de)
    conditions.push(`v.data >= $${params.length}`)
  }

  const query = `
    SELECT v.id, v.origem, v.destino, v.data, v.horario, v.preco, v.imagem,
           o.tipo AS tipo_onibus, o.total_assentos,
           (SELECT COUNT(*)::int FROM viagem_assentos va WHERE va.viagem_id = v.id AND va.status = 'LIVRE') AS assentos_disponiveis
    FROM viagens v
    JOIN onibus o ON o.id = v.onibus_id
    WHERE ${conditions.join(' AND ')}
    ORDER BY v.data ASC, v.horario ASC
  `

  try {
    const { rows } = await pool.query(query, params)
    return res.status(200).json({ viagens: rows })
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

async function buscarPublico(req, res) {
  try {
    const { id } = req.params
    const { rows } = await pool.query(`
      SELECT v.id, v.origem, v.destino, v.data, v.horario, v.preco, v.status, v.imagem,
             o.tipo AS tipo_onibus, o.total_assentos,
             (SELECT COUNT(*)::int FROM viagem_assentos va WHERE va.viagem_id = v.id AND va.status = 'LIVRE') AS assentos_disponiveis
      FROM viagens v
      JOIN onibus o ON o.id = v.onibus_id
      WHERE v.id = $1
    `, [id])
    if (!rows[0]) return res.status(404).json({ erro: 'Viagem não encontrada' })
    return res.status(200).json(rows[0])
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

async function sugestoes(req, res) {
  try {
    const [origensResult, destinosResult] = await Promise.all([
      pool.query('SELECT DISTINCT origem FROM viagens WHERE status = $1 ORDER BY origem ASC', ['ATIVA']),
      pool.query('SELECT DISTINCT destino FROM viagens WHERE status = $1 ORDER BY destino ASC', ['ATIVA']),
    ])
    return res.status(200).json({
      origens: origensResult.rows.map(r => r.origem),
      destinos: destinosResult.rows.map(r => r.destino),
    })
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

module.exports = { listarPublico, buscarPublico, sugestoes }
