import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ShieldCheck } from 'lucide-react'
import { cadastro } from '../services/auth'
import logoLeotur from '../assets/images/Login.png'

export default function Cadastro() {
  const [form, setForm] = useState({ nome: '', email: '', cpf: '', nascimento: '', senha: '' })
  const [carregando, setCarregando] = useState(false)
  const navigate = useNavigate()

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setCarregando(true)
    try {
      await cadastro(form)
      toast.success('Conta criada com sucesso!')
      navigate('/login')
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
        <p>Viaje com conforto e segurança</p>
        <ul className="auth-brand-features">
          <li><ShieldCheck size={16} strokeWidth={2} />Viagens confortáveis e seguras</li>
        </ul>
      </div>

      <div className="auth-panel-form">
        <div className="auth-form-inner">
          <h2>Criar conta</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Nome completo</label>
              <input
                type="text"
                name="nome"
                className="form-control auth-input"
                value={form.nome}
                onChange={handleChange}
                required
                autoFocus
              />
            </div>

            <div className="mb-3">
              <label className="form-label">E-mail</label>
              <input
                type="email"
                name="email"
                className="form-control auth-input"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">CPF</label>
              <input
                type="text"
                name="cpf"
                className="form-control auth-input"
                placeholder="000.000.000-00"
                value={form.cpf}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Data de nascimento</label>
              <input
                type="date"
                name="nascimento"
                className="form-control auth-input"
                value={form.nascimento}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Senha</label>
              <input
                type="password"
                name="senha"
                className="form-control auth-input"
                value={form.senha}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn auth-btn w-100" disabled={carregando}>
              {carregando ? 'Cadastrando...' : 'Criar conta'}
            </button>
          </form>

          <p className="auth-link">
            Já tem conta? <Link to="/login">Entrar</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
