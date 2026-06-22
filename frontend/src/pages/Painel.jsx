import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Ticket, User, LogOut } from 'lucide-react'
import logoLeotur from '../assets/images/Login.png'

export default function Painel() {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState(null)
  const [mostrarDados, setMostrarDados] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login')
      return
    }
    const u = JSON.parse(localStorage.getItem('usuario') || '{}')
    if (u.perfil === 'ADMIN') {
      navigate('/admin/painel')
      return
    }
    setUsuario(u)
  }, [navigate])

  function handleSair() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    navigate('/')
  }

  if (!usuario) return null

  return (
    <div className="viagens-publicas">
      <nav className="viagens-nav">
        <Link to="/" className="viagens-nav-brand">
          <img src={logoLeotur} alt="LeoTur" className="nav-logo" />
          <span className="nav-brand-text">LEOTUR</span>
        </Link>
        <div className="viagens-nav-actions">
          <Link to="/painel" className="btn viagens-nav-btn-outline">Meu Painel</Link>
          <button className="btn viagens-nav-btn" onClick={handleSair}>Sair</button>
        </div>
      </nav>

      <div className="painel-page">
        <div className="painel-header">
          <h1 className="painel-saudacao">Olá, {usuario.nome}</h1>
          <p className="painel-subtitulo">O que você quer fazer hoje?</p>
        </div>

        <div className="painel-cards">

          <Link to="/viagens" className="painel-card">
            <Search size={28} strokeWidth={1.5} className="painel-card-icon" />
            <div className="painel-card-titulo">Buscar viagens</div>
            <div className="painel-card-desc">Encontre e reserve sua próxima viagem</div>
          </Link>

          <Link to="/minhas-reservas" className="painel-card">
            <Ticket size={28} strokeWidth={1.5} className="painel-card-icon" />
            <div className="painel-card-titulo">Minhas reservas</div>
            <div className="painel-card-desc">Veja e acompanhe suas reservas</div>
          </Link>

          <div
            className={`painel-card${mostrarDados ? ' painel-card--ativo' : ''}`}
            onClick={() => setMostrarDados(v => !v)}
            style={{ cursor: 'pointer' }}
          >
            <User size={28} strokeWidth={1.5} className="painel-card-icon" />
            <div className="painel-card-titulo">Meus dados</div>
            {mostrarDados ? (
              <div className="painel-dados">
                <p>
                  <span className="painel-dados-label">Nome</span>
                  {usuario.nome}
                </p>
                <p>
                  <span className="painel-dados-label">E-mail</span>
                  {usuario.email}
                </p>
              </div>
            ) : (
              <div className="painel-card-desc">Veja seus dados cadastrais</div>
            )}
          </div>

          <button className="painel-card painel-card--sair" onClick={handleSair}>
            <LogOut size={28} strokeWidth={1.5} className="painel-card-icon" />
            <div className="painel-card-titulo">Sair</div>
            <div className="painel-card-desc">Encerrar sessão</div>
          </button>

        </div>
      </div>
    </div>
  )
}
