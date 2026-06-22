import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { listarViagensPublicas, buscarSugestoes } from '../services/publicoService'
import logoLeotur from '../assets/images/Login.png'

const API_URL = 'https://backend-production-a5f4.up.railway.app'

const TIPO_LABELS = {
  CONVENCIONAL: 'Convencional',
  EXECUTIVO: 'Executivo',
  SEMI_LEITO: 'Semi-Leito',
  LEITO: 'Leito',
  LEITO_CAMA: 'Leito Cama',
}

const FORM_VAZIO = {
  origem: '',
  destino: '',
  data_de: '',
}

function formatarData(data) {
  const dateStr = data.split('T')[0]
  const [ano, mes, dia] = dateStr.split('-')
  return `${dia}/${mes}/${ano}`
}

function formatarPreco(preco) {
  return Number(preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function ViagensPublicas() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const usuarioNav = token ? JSON.parse(localStorage.getItem('usuario') || 'null') : null

  function handleSair() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    navigate('/')
  }

  const [filtros, setFiltros] = useState(FORM_VAZIO)
  const [viagens, setViagens] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [sugestoesOrigens, setSugestoesOrigens] = useState([])
  const [sugestoesDestinos, setSugestoesDestinos] = useState([])
  const [mostrarSugestoesOrigem, setMostrarSugestoesOrigem] = useState(false)
  const [mostrarSugestoesDestino, setMostrarSugestoesDestino] = useState(false)

  useEffect(() => {
    buscarComFiltros(FORM_VAZIO)
    buscarSugestoes()
      .then(data => {
        setSugestoesOrigens(data.origens)
        setSugestoesDestinos(data.destinos)
      })
      .catch(() => {})
  }, [])

  const sugestoesOrigemFiltradas = sugestoesOrigens.filter(o =>
    o.toLowerCase().includes(filtros.origem.toLowerCase())
  )

  const sugestoesDestinoFiltradas = sugestoesDestinos.filter(d =>
    d.toLowerCase().includes(filtros.destino.toLowerCase())
  )

  async function buscarComFiltros(params) {
    setCarregando(true)
    setErro('')
    try {
      const data = await listarViagensPublicas(params)
      setViagens(data.viagens)
    } catch (err) {
      setErro(err.message)
    } finally {
      setCarregando(false)
    }
  }

  function handleChange(e) {
    setFiltros({ ...filtros, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    buscarComFiltros(filtros)
  }

  function handleLimpar() {
    setFiltros(FORM_VAZIO)
    buscarComFiltros(FORM_VAZIO)
  }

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

      <div className="viagens-hero">
        <h1>Encontre sua próxima viagem</h1>

        <form onSubmit={handleSubmit}>
          <div className="viagens-filtros-card">
            <div className="row g-3">
              <div className="col-md-3 col-sm-6">
                <label className="filtros-label">Origem</label>
                <div className="filtros-autocomplete-wrapper">
                  <input
                    type="text"
                    name="origem"
                    className="form-control filtros-input"
                    placeholder="Ex: São Paulo"
                    value={filtros.origem}
                    onChange={handleChange}
                    onFocus={() => setMostrarSugestoesOrigem(true)}
                    onBlur={() => setTimeout(() => setMostrarSugestoesOrigem(false), 150)}
                    onKeyDown={e => { if (e.key === 'Escape') setMostrarSugestoesOrigem(false) }}
                    autoComplete="off"
                  />
                  {mostrarSugestoesOrigem && sugestoesOrigemFiltradas.length > 0 && (
                    <ul className="filtros-sugestoes">
                      {sugestoesOrigemFiltradas.map(s => (
                        <li
                          key={s}
                          className="filtros-sugestao-item"
                          onMouseDown={() => {
                            setFiltros(f => ({ ...f, origem: s }))
                            setMostrarSugestoesOrigem(false)
                          }}
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="col-md-3 col-sm-6">
                <label className="filtros-label">Destino</label>
                <div className="filtros-autocomplete-wrapper">
                  <input
                    type="text"
                    name="destino"
                    className="form-control filtros-input"
                    placeholder="Ex: Rio de Janeiro"
                    value={filtros.destino}
                    onChange={handleChange}
                    onFocus={() => setMostrarSugestoesDestino(true)}
                    onBlur={() => setTimeout(() => setMostrarSugestoesDestino(false), 150)}
                    onKeyDown={e => { if (e.key === 'Escape') setMostrarSugestoesDestino(false) }}
                    autoComplete="off"
                  />
                  {mostrarSugestoesDestino && sugestoesDestinoFiltradas.length > 0 && (
                    <ul className="filtros-sugestoes">
                      {sugestoesDestinoFiltradas.map(s => (
                        <li
                          key={s}
                          className="filtros-sugestao-item"
                          onMouseDown={() => {
                            setFiltros(f => ({ ...f, destino: s }))
                            setMostrarSugestoesDestino(false)
                          }}
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="col-md-3 col-sm-6">
                <label className="filtros-label">Data a partir de</label>
                <input
                  type="date"
                  name="data_de"
                  className="form-control filtros-input"
                  value={filtros.data_de}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-3 col-sm-12 d-flex align-items-end gap-2">
                <button
                  type="button"
                  className="btn filtros-btn-limpar flex-fill"
                  onClick={handleLimpar}
                >
                  Limpar
                </button>
                <button type="submit" className="btn filtros-btn-buscar flex-fill">
                  Buscar
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      <div className="viagens-resultados">
        {erro && <div className="admin-error">{erro}</div>}

        {carregando ? (
          <p className="admin-loading">Carregando...</p>
        ) : (
          <>
            <p className="viagens-count">
              {viagens.length}{' '}
              {viagens.length === 1 ? 'viagem encontrada' : 'viagens encontradas'}
            </p>

            {viagens.length === 0 ? (
              <div className="viagens-empty">
                <h3>Nenhuma viagem encontrada</h3>
                <p>Tente ajustar os filtros ou pesquisar por outras datas.</p>
              </div>
            ) : (
              <div className="row g-4">
                {viagens.map(v => (
                  <div key={v.id} className="col-lg-4 col-md-6">
                    <div className="viagem-card">
                      <img
                        src={v.imagem
                          ? `${API_URL}/uploads/${v.imagem}`
                          : `https://picsum.photos/seed/${encodeURIComponent(v.destino)}/400/200`}
                        alt={v.destino}
                        className="viagem-card-img"
                      />
                      <div className="viagem-card-header">
                        <div className="viagem-rota">
                          {v.origem}
                          <span className="viagem-rota-seta"> → </span>
                          {v.destino}
                        </div>
                      </div>

                      <div className="viagem-card-body">
                        <div>
                          <span className="viagem-tipo-badge">
                            {TIPO_LABELS[v.tipo_onibus] || v.tipo_onibus}
                          </span>
                        </div>
                        <div>
                          <div className="viagem-info-label">Data e horário</div>
                          <div className="viagem-info-row">
                            {formatarData(v.data)} · {v.horario.slice(0, 5)}
                          </div>
                        </div>
                        <div>
                          <div className="viagem-info-label">Assentos disponíveis</div>
                          <div className="viagem-info-row">{v.assentos_disponiveis} assentos</div>
                        </div>
                      </div>

                      <div className="viagem-card-footer">
                        <span className="viagem-preco">{formatarPreco(v.preco)}</span>
                        <Link to={`/viagens/${v.id}`} className="btn viagem-card-link">
                          Ver detalhes
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
