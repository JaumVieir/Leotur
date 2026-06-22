import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { buscarViagem } from '../services/publicoService'
import logoLeotur from '../assets/images/Login.png'
import { criarReserva } from '../services/reservasService'
import SeletorAssentos from '../components/SeletorAssentos/SeletorAssentos'

const TIPO_LABELS = {
  CONVENCIONAL: 'Convencional',
  EXECUTIVO: 'Executivo',
  SEMI_LEITO: 'Semi-Leito',
  LEITO: 'Leito',
  LEITO_CAMA: 'Leito Cama',
}

const STATUS_LABELS = {
  ATIVA: 'Ativa',
  PAUSADA: 'Pausada',
  SUSPENSA: 'Suspensa',
  CANCELADA: 'Cancelada',
  FINALIZADA: 'Finalizada',
}

const STATUS_CORES = {
  ATIVA: { background: '#d1fae5', color: '#065f46' },
  PAUSADA: { background: '#fef9c3', color: '#713f12' },
  SUSPENSA: { background: '#ffedd5', color: '#9a3412' },
  CANCELADA: { background: '#f3f4f6', color: '#6b7280' },
  FINALIZADA: { background: '#e0e7ff', color: '#3730a3' },
}

const STATUS_MENSAGENS = {
  PAUSADA: 'Reservas pausadas temporariamente',
  SUSPENSA: 'Viagem suspensa',
  CANCELADA: 'Viagem cancelada',
  FINALIZADA: 'Viagem encerrada',
}

function formatarData(data) {
  const dateStr = data.split('T')[0]
  const [ano, mes, dia] = dateStr.split('-')
  return `${dia}/${mes}/${ano}`
}

function formatarPreco(preco) {
  return Number(preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function DetalhesViagem() {
  const { id } = useParams()
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const usuarioNav = token ? JSON.parse(localStorage.getItem('usuario') || 'null') : null

  function handleSair() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    navigate('/')
  }

  const [viagem, setViagem] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [naoEncontrada, setNaoEncontrada] = useState(false)
  const [erro, setErro] = useState('')
  const [mostrarSeletor, setMostrarSeletor] = useState(false)
  const [assentosSelecionados, setAssentosSelecionados] = useState([])
  const [confirmando, setConfirmando] = useState(false)
  const [chaveSelector, setChaveSelector] = useState(0)
  const bodyRef = useRef(null)

  async function carregarViagem() {
    try {
      const data = await buscarViagem(id)
      setViagem(data)
    } catch (err) {
      if (err.status === 404) {
        setNaoEncontrada(true)
      } else {
        setErro(err.message)
      }
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregarViagem()
  }, [id])


  const ativa = viagem?.status === 'ATIVA'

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

      {carregando ? (
        <p className="admin-loading" style={{ paddingTop: '4rem' }}>Carregando...</p>
      ) : naoEncontrada ? (
        <div className="detalhe-404">
          <h2>Viagem não encontrada</h2>
          <p>Esta viagem não existe ou não está mais disponível.</p>
          <Link to="/viagens" className="btn filtros-btn-buscar">Ver outras viagens</Link>
        </div>
      ) : erro ? (
        <div className="detalhe-404">
          <h2>Erro ao carregar viagem</h2>
          <p>{erro}</p>
          <Link to="/viagens" className="btn filtros-btn-buscar">Ver outras viagens</Link>
        </div>
      ) : viagem && (
        <>
          <div className="detalhe-hero">
            <Link to="/viagens" className="detalhe-back">← Voltar</Link>
            <span className="detalhe-hero-sep">|</span>
            <div className="detalhe-hero-rota">
              {viagem.origem}
              <span className="detalhe-hero-rota-seta"> → </span>
              {viagem.destino}
            </div>
            <span className="detalhe-hero-sep">|</span>
            <span className="viagem-tipo-badge detalhe-hero-badge">
              {TIPO_LABELS[viagem.tipo_onibus] || viagem.tipo_onibus}
            </span>
          </div>

          <div className="detalhe-body" ref={bodyRef}>
            {mostrarSeletor ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start' }}>
                <SeletorAssentos
                  key={chaveSelector}
                  viagemId={viagem.id}
                  tipoOnibus={viagem.tipo_onibus}
                  onSelecaoChange={setAssentosSelecionados}
                />
              </div>
            ) : (
              <img
                src={viagem.imagem
                  ? `https://backend-production-a5f4.up.railway.app/uploads/${viagem.imagem}`
                  : `https://picsum.photos/seed/${encodeURIComponent(viagem.destino)}/600/400`}
                alt={viagem.destino}
                className="detalhe-foto"
              />
            )}

            <div>
              <div className="detalhe-info-card">
                <h3 className="detalhe-section-title">Detalhes da viagem</h3>

                <div className="detalhe-info-row">
                  <span className="detalhe-info-label">Data</span>
                  <span className="detalhe-info-value">{formatarData(viagem.data)}</span>
                </div>
                <div className="detalhe-info-row">
                  <span className="detalhe-info-label">Horário</span>
                  <span className="detalhe-info-value">{viagem.horario.slice(0, 5)}</span>
                </div>
                <div className="detalhe-info-row">
                  <span className="detalhe-info-label">Tipo de ônibus</span>
                  <span className="detalhe-info-value">
                    {TIPO_LABELS[viagem.tipo_onibus] || viagem.tipo_onibus}
                  </span>
                </div>
                <div className="detalhe-info-row">
                  <span className="detalhe-info-label">Assentos disponíveis</span>
                  <span className="detalhe-info-value">
                    {viagem.assentos_disponiveis} de {viagem.total_assentos}
                  </span>
                </div>
                <div className="detalhe-info-row">
                  <span className="detalhe-info-label">Status</span>
                  <span>
                    <span
                      className="admin-badge"
                      style={STATUS_CORES[viagem.status] || { background: '#f3f4f6', color: '#6b7280' }}
                    >
                      {STATUS_LABELS[viagem.status] || viagem.status}
                    </span>
                  </span>
                </div>
              </div>

              {mostrarSeletor && assentosSelecionados.length > 0 && (
                <div className="detalhe-resumo-card">
                  <p className="detalhe-resumo-label">Assentos selecionados</p>
                  <p className="detalhe-resumo-assentos">{assentosSelecionados.join(', ')}</p>
                  <p className="detalhe-resumo-total">
                    {(assentosSelecionados.length * Number(viagem.preco)).toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
                  </p>
                </div>
              )}
            </div>

            <div className="detalhe-booking-card">
              <div className="detalhe-preco">{formatarPreco(viagem.preco)}</div>
              <button
                className="btn detalhe-btn-reservar"
                disabled={!ativa}
                onClick={() => {
                  const token = localStorage.getItem('token')
                  if (!token) {
                    navigate('/login')
                    return
                  }
                  setMostrarSeletor(true)
                }}
              >
                {mostrarSeletor ? 'Alterar seleção' : 'Reservar'}
              </button>
              {!ativa && STATUS_MENSAGENS[viagem.status] && (
                <p className="detalhe-status-msg">{STATUS_MENSAGENS[viagem.status]}</p>
              )}
              {mostrarSeletor && assentosSelecionados.length > 0 && (
                <>
                  <button
                    className="btn detalhe-btn-confirmar"
                    disabled={confirmando}
                    onClick={async () => {
                      setConfirmando(true)
                      try {
                        await criarReserva({ viagem_id: viagem.id, assentos: assentosSelecionados })
                        navigate('/minhas-reservas')
                      } catch (err) {
                        if (err.status === 409) {
                          toast.error('Um ou mais assentos já foram reservados. Escolha outros assentos.')
                          setChaveSelector(k => k + 1)
                          setAssentosSelecionados([])
                          carregarViagem()
                        } else {
                          toast.error(err.message)
                        }
                      } finally {
                        setConfirmando(false)
                      }
                    }}
                  >
                    {confirmando
                      ? 'Confirmando...'
                      : `Confirmar ${assentosSelecionados.length} assento(s) — ${formatarPreco(assentosSelecionados.length * Number(viagem.preco))}`}
                  </button>
                </>
              )}
            </div>
          </div>

        </>
      )}
    </div>
  )
}
