import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { listarMinhasReservas } from '../services/reservasService'
import logoLeotur from '../assets/images/Login.png'

const STATUS_CORES = {
  PENDENTE: { background: '#fef9c3', color: '#713f12' },
  PAGA: { background: '#d1fae5', color: '#065f46' },
  CANCELADA: { background: '#f3f4f6', color: '#6b7280' },
  ESTORNADA: { background: '#fee2e2', color: '#991b1b' },
}

const TIPO_LABELS = {
  CONVENCIONAL: 'Convencional',
  EXECUTIVO: 'Executivo',
  SEMI_LEITO: 'Semi-Leito',
  LEITO: 'Leito',
  LEITO_CAMA: 'Leito Cama',
}

function formatarData(data) {
  const dateStr = data.split('T')[0]
  const [ano, mes, dia] = dateStr.split('-')
  return `${dia}/${mes}/${ano}`
}

function formatarPreco(valor) {
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function MinhasReservas() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const usuarioNav = token ? JSON.parse(localStorage.getItem('usuario') || 'null') : null

  function handleSair() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    navigate('/')
  }

  const [reservas, setReservas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [expandidaId, setExpandidaId] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login')
      return
    }
    async function carregar() {
      try {
        const data = await listarMinhasReservas()
        setReservas(data.reservas)
      } catch (err) {
        toast.error(err.message)
      } finally {
        setCarregando(false)
      }
    }
    carregar()
  }, [navigate])

  return (
    <div className="viagens-publicas">
      <nav className="viagens-nav">
        <Link to="/" className="viagens-nav-brand">
          <img src={logoLeotur} alt="LeoTur" className="nav-logo" />
          <span className="nav-brand-text">LEOTUR</span>
        </Link>
        {usuarioNav ? (
          <div className="viagens-nav-actions">
            {usuarioNav.perfil === 'ADMIN'
              ? <Link to="/admin/painel" className="btn viagens-nav-btn-outline">Painel Admin</Link>
              : <Link to="/painel" className="btn viagens-nav-btn-outline">Meu Painel</Link>
            }
            <button className="btn viagens-nav-btn" onClick={handleSair}>Sair</button>
          </div>
        ) : (
          <div className="viagens-nav-actions">
            <Link to="/cadastro" className="btn viagens-nav-btn-outline">Cadastro</Link>
            <Link to="/login" className="btn viagens-nav-btn">Entrar</Link>
          </div>
        )}
      </nav>

      <div className="reservas-page">
        <h1 className="reservas-titulo">Minhas Reservas</h1>

        {carregando ? (
          <p className="admin-loading">Carregando...</p>
        ) : reservas.length === 0 ? (
          <div className="viagens-empty">
            <h3>Você ainda não possui reservas</h3>
            <p>Explore as viagens disponíveis e reserve seus assentos.</p>
            <Link to="/viagens" className="btn filtros-btn-buscar" style={{ marginTop: '1rem' }}>
              Ver viagens
            </Link>
          </div>
        ) : (
          <div className="reservas-lista">
            {reservas.map(r => (
              <div
                key={r.id}
                className="reserva-card"
                onClick={() => setExpandidaId(expandidaId === r.id ? null : r.id)}
              >
                <div className="reserva-card-header">
                  <div className="reserva-rota">
                    {r.origem}
                    <span className="reserva-rota-seta"> → </span>
                    {r.destino}
                  </div>
                  <span
                    className="admin-badge"
                    style={STATUS_CORES[r.status] || { background: '#f3f4f6', color: '#6b7280' }}
                  >
                    {r.status}
                  </span>
                </div>

                <div className="reserva-card-meta">
                  <span>{formatarData(r.data)}</span>
                  <span>{r.horario?.slice(0, 5)}</span>
                  <span>{TIPO_LABELS[r.tipo_onibus] || r.tipo_onibus}</span>
                  <span className="reserva-valor">{formatarPreco(r.valor_total)}</span>
                  <span className="reserva-expandir">{expandidaId === r.id ? '▲' : '▼'}</span>
                </div>

                {expandidaId === r.id && (
                  <div className="reserva-card-detalhes">
                    <div className="reserva-detalhe-row">
                      <span className="reserva-detalhe-label">Assentos</span>
                      <span className="reserva-detalhe-valor">{r.assentos?.join(', ')}</span>
                    </div>
                    <div className="reserva-detalhe-row">
                      <span className="reserva-detalhe-label">Passageiros</span>
                      <span className="reserva-detalhe-valor">{r.total_passageiros}</span>
                    </div>
                    <div className="reserva-detalhe-row">
                      <span className="reserva-detalhe-label">Valor total</span>
                      <span className="reserva-detalhe-valor">{formatarPreco(r.valor_total)}</span>
                    </div>
                    <div className="reserva-detalhe-row">
                      <span className="reserva-detalhe-label">Status</span>
                      <span
                        className="admin-badge"
                        style={STATUS_CORES[r.status] || { background: '#f3f4f6', color: '#6b7280' }}
                      >
                        {r.status}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
