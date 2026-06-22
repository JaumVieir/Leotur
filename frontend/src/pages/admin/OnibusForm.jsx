import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { buscarOnibus, criarOnibus, editarOnibus } from '../../services/onibusService'
import logoLeotur from '../../assets/images/Login.png'

const TIPOS = ['CONVENCIONAL', 'EXECUTIVO', 'SEMI_LEITO', 'LEITO', 'LEITO_CAMA']

const TIPO_LABELS = {
  CONVENCIONAL: 'Convencional',
  EXECUTIVO: 'Executivo',
  SEMI_LEITO: 'Semi-Leito',
  LEITO: 'Leito',
  LEITO_CAMA: 'Leito Cama',
}

const FORM_VAZIO = {
  identificador: '',
  placa: '',
  marca: '',
  modelo: '',
  tipo: 'CONVENCIONAL',
  total_assentos: '',
}

export default function OnibusForm() {
  const { id } = useParams()
  const modoEdicao = Boolean(id)
  const [form, setForm] = useState(FORM_VAZIO)
  const [carregando, setCarregando] = useState(false)
  const navigate = useNavigate()

  function handleSair() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    navigate('/')
  }

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}')
    if (usuario.perfil !== 'ADMIN') {
      navigate('/')
      return
    }
    if (modoEdicao) carregar()
  }, [])

  async function carregar() {
    try {
      const o = await buscarOnibus(id)
      setForm({
        identificador: o.identificador,
        placa: o.placa,
        marca: o.marca,
        modelo: o.modelo,
        tipo: o.tipo,
        total_assentos: String(o.total_assentos),
      })
    } catch (err) {
      toast.error(err.message)
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setCarregando(true)
    try {
      const payload = { ...form, total_assentos: parseInt(form.total_assentos, 10) }
      if (modoEdicao) {
        await editarOnibus(id, payload)
        toast.success('Ônibus atualizado!')
      } else {
        await criarOnibus(payload)
        toast.success('Ônibus cadastrado!')
      }
      navigate('/admin/onibus')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <>
      <nav className="viagens-nav">
        <Link to="/admin/painel" className="viagens-nav-brand">
          <img src={logoLeotur} alt="LeoTur" className="nav-logo" />
          <span className="nav-brand-text">LEOTUR</span>
        </Link>
        <div className="viagens-nav-actions">
          <span className="nav-admin-badge">Admin</span>
          <Link to="/admin/painel" className="btn viagens-nav-btn-outline">Painel Admin</Link>
          <button className="btn viagens-nav-btn" onClick={handleSair}>Sair</button>
        </div>
      </nav>
      <div className="admin-page">
      <div className="admin-header">
        <h1>{modoEdicao ? 'Editar Ônibus' : 'Novo Ônibus'}</h1>
      </div>

      <div className="admin-form-card">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Identificador</label>
              <input
                type="text"
                name="identificador"
                className="form-control admin-input"
                value={form.identificador}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Placa</label>
              <input
                type="text"
                name="placa"
                className="form-control admin-input"
                value={form.placa}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Marca</label>
              <input
                type="text"
                name="marca"
                className="form-control admin-input"
                value={form.marca}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Modelo</label>
              <input
                type="text"
                name="modelo"
                className="form-control admin-input"
                value={form.modelo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Tipo</label>
              <select
                name="tipo"
                className="form-select admin-input"
                value={form.tipo}
                onChange={handleChange}
                required
              >
                {TIPOS.map(t => (
                  <option key={t} value={t}>{TIPO_LABELS[t]}</option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label">Total de Assentos</label>
              <input
                type="number"
                name="total_assentos"
                className="form-control admin-input"
                value={form.total_assentos}
                onChange={handleChange}
                min="1"
                required
              />
            </div>
          </div>

          <div className="admin-form-actions">
            <button
              type="button"
              className="btn admin-btn-secondary"
              onClick={() => navigate('/admin/onibus')}
            >
              Cancelar
            </button>
            <button type="submit" className="btn admin-btn-primary" disabled={carregando}>
              {carregando ? 'Salvando...' : modoEdicao ? 'Salvar alterações' : 'Cadastrar'}
            </button>
          </div>
        </form>
      </div>
    </div>
    </>
  )
}
