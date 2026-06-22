import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MapPin, Bus, LogOut } from 'lucide-react'
import logoLeotur from '../../assets/images/Login.png'

export default function PainelAdmin() {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const u = JSON.parse(localStorage.getItem('usuario') || '{}')
    if (!token || u.perfil !== 'ADMIN') {
      navigate('/login')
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
        <Link to="/admin/painel" className="viagens-nav-brand">
          <img src={logoLeotur} alt="LeoTur" className="nav-logo" />
          <span className="nav-brand-text">LEOTUR</span>
        </Link>
        <div className="viagens-nav-actions">
          <span className="nav-admin-badge">Admin</span>
          <button className="btn viagens-nav-btn" onClick={handleSair}>Sair</button>
        </div>
      </nav>

      <div className="painel-page">
        <div className="painel-header">
          <h1 className="painel-saudacao">Olá, {usuario.nome}</h1>
          <p className="painel-subtitulo">Painel Administrativo</p>
        </div>

        <div className="painel-cards">
          <Link to="/admin/viagens" className="painel-card">
            <MapPin size={28} strokeWidth={1.5} className="painel-card-icon" />
            <div className="painel-card-titulo">Viagens</div>
            <div className="painel-card-desc">Gerenciar viagens, status e assentos</div>
          </Link>

          <Link to="/admin/onibus" className="painel-card">
            <Bus size={28} strokeWidth={1.5} className="painel-card-icon" />
            <div className="painel-card-titulo">Ônibus</div>
            <div className="painel-card-desc">Gerenciar frota de ônibus</div>
          </Link>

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
