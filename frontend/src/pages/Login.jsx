import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ShieldCheck } from 'lucide-react'
import { login } from '../services/auth'
import logoLeotur from '../assets/images/Login.png'

export default function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [carregando, setCarregando] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setCarregando(true)
    try {
      const data = await login(email, senha)
      localStorage.setItem('token', data.token)
      localStorage.setItem('usuario', JSON.stringify(data.usuario))
      navigate(data.usuario?.perfil === 'ADMIN' ? '/admin/painel' : '/painel')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-panel-brand">
        <img src={logoLeotur} alt="LeoTur" className="auth-logo" />
        <p>Sua próxima viagem começa aqui</p>
        <ul className="auth-brand-features">
          <li><ShieldCheck size={16} strokeWidth={2} />Viagens confortáveis e seguras</li>
        </ul>
      </div>

      <div className="auth-panel-form">
        <div className="auth-form-inner">
          <h2>Entrar na conta</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">E-mail</label>
              <input
                type="email"
                className="form-control auth-input"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Senha</label>
              <input
                type="password"
                className="form-control auth-input"
                value={senha}
                onChange={e => setSenha(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn auth-btn w-100" disabled={carregando}>
              {carregando ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <p className="auth-link">
            Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
