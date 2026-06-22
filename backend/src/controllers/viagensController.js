const pool = require('../db')

const STATUS_VALIDOS = ['ATIVA', 'PAUSADA', 'FINALIZADA', 'SUSPENSA', 'CANCELADA']

async function listar(req, res) {
  try {
    const { rows } = await pool.query(`
      SELECT v.*, o.identificador AS onibus_identificador, o.placa AS onibus_placa
      FROM viagens v
      JOIN onibus o ON o.id = v.onibus_id
      ORDER BY v.criado_em DESC
    `)
    return res.status(200).json({ viagens: rows })
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

async function buscarPorId(req, res) {
  try {
    const { id } = req.params
    const { rows } = await pool.query(`
      SELECT v.*, o.identificador AS onibus_identificador, o.placa AS onibus_placa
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

async function criar(req, res) {
  const { onibus_id, origem, destino, data, horario, preco } = req.body

  if (!onibus_id || !origem || !destino || !data || !horario || !preco) {
    return res.status(400).json({ erro: 'Todos os campos são obrigatórios' })
  }
  if (isNaN(Number(preco)) || Number(preco) <= 0) {
    return res.status(400).json({ erro: 'Preço deve ser um número positivo' })
  }

  const imagem = req.file ? req.file.filename : null

  const client = await pool.connect()
  try {
    await client.query('BEGIN')

    const { rows: onibusRows } = await client.query(
      'SELECT id, total_assentos FROM onibus WHERE id = $1 AND ativo = true',
      [onibus_id]
    )
    if (!onibusRows[0]) {
      await client.query('ROLLBACK')
      return res.status(400).json({ erro: 'Ônibus não encontrado ou inativo' })
    }

    const { rows } = await client.query(
      'INSERT INTO viagens (onibus_id, origem, destino, data, horario, preco, status, imagem) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *',
      [onibus_id, origem, destino, data, horario, Number(preco), 'ATIVA', imagem]
    )
    const viagem = rows[0]
    const totalAssentos = onibusRows[0].total_assentos

    if (totalAssentos > 0) {
      const assentosValues = Array.from({ length: totalAssentos }, (_, i) =>
        `(${viagem.id}, ${i + 1}, 'LIVRE')`
      ).join(',')
      await client.query(
        `INSERT INTO viagem_assentos (viagem_id, numero, status) VALUES ${assentosValues}`
      )
    }

    await client.query('COMMIT')
    return res.status(201).json({ mensagem: 'Viagem cadastrada com sucesso', viagem })
  } catch {
    await client.query('ROLLBACK')
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  } finally {
    client.release()
  }
}

async function editar(req, res) {
  const { id } = req.params
  const { onibus_id, origem, destino, data, horario, preco } = req.body

  if (!onibus_id || !origem || !destino || !data || !horario || !preco) {
    return res.status(400).json({ erro: 'Todos os campos são obrigatórios' })
  }
  if (isNaN(Number(preco)) || Number(preco) <= 0) {
    return res.status(400).json({ erro: 'Preço deve ser um número positivo' })
  }

  try {
    const { rows: onibusRows } = await pool.query(
      'SELECT id FROM onibus WHERE id = $1 AND ativo = true',
      [onibus_id]
    )
    if (!onibusRows[0]) return res.status(400).json({ erro: 'Ônibus não encontrado ou inativo' })

    let rows
    if (req.file) {
      const result = await pool.query(
        'UPDATE viagens SET onibus_id=$1, origem=$2, destino=$3, data=$4, horario=$5, preco=$6, imagem=$7 WHERE id=$8 RETURNING *',
        [onibus_id, origem, destino, data, horario, Number(preco), req.file.filename, id]
      )
      rows = result.rows
    } else {
      const result = await pool.query(
        'UPDATE viagens SET onibus_id=$1, origem=$2, destino=$3, data=$4, horario=$5, preco=$6 WHERE id=$7 RETURNING *',
        [onibus_id, origem, destino, data, horario, Number(preco), id]
      )
      rows = result.rows
    }
    if (!rows[0]) return res.status(404).json({ erro: 'Viagem não encontrada' })
    return res.status(200).json({ mensagem: 'Viagem atualizada com sucesso', viagem: rows[0] })
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

async function alterarStatus(req, res) {
  const { id } = req.params
  const { status } = req.body

  if (!status) return res.status(400).json({ erro: 'Status é obrigatório' })
  if (!STATUS_VALIDOS.includes(status)) return res.status(400).json({ erro: 'Status inválido' })

  try {
    const { rows } = await pool.query(
      'UPDATE viagens SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    )
    if (!rows[0]) return res.status(404).json({ erro: 'Viagem não encontrada' })
    return res.status(200).json({ mensagem: 'Status atualizado com sucesso', viagem: rows[0] })
  } catch {
    return res.status(500).json({ erro: 'Erro interno do servidor' })
  }
}

module.exports = { listar, buscarPorId, criar, editar, alterarStatus }
