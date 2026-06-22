import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { buscarViagem, criarViagem, editarViagem, listarOnibusAtivos } from '../../services/viagensService'
import logoLeotur from '../../assets/images/Login.png'

const FORM_VAZIO = {
  onibus_id: '',
  origem: '',
  destino: '',
  data: '',
  horario: '',
  preco: '',
}

export default function ViagensForm() {
  const { id } = useParams()
  const modoEdicao = Boolean(id)
  const [form, setForm] = useState(FORM_VAZIO)
  const [onibus, setOnibus] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [imagemFile, setImagemFile] = useState(null)
  const [imagemPreview, setImagemPreview] = useState(null)
  const [imagemAtual, setImagemAtual] = useState(null)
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
    carregarOnibus()
    if (modoEdicao) carregarViagem()
  }, [])

  async function carregarOnibus() {
    try {
      const data = await listarOnibusAtivos()
      setOnibus(data.onibus)
    } catch (err) {
      toast.error(err.message)
    }
  }

  async function carregarViagem() {
    try {
      const v = await buscarViagem(id)
      setForm({
        onibus_id: String(v.onibus_id),
        origem: v.origem,
        destino: v.destino,
        data: v.data.split('T')[0],
        horario: v.horario.slice(0, 5),
        preco: String(v.preco),
      })
      setImagemAtual(v.imagem || null)
    } catch (err) {
      toast.error(err.message)
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleImagemChange(e) {
    const file = e.target.files[0]
    if (!file) return
    setImagemFile(file)
    setImagemPreview(URL.createObjectURL(file))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setCarregando(true)
    try {
      const formData = new FormData()
      formData.append('onibus_id', parseInt(form.onibus_id, 10))
      formData.append('origem', form.origem)
      formData.append('destino', form.destino)
      formData.append('data', form.data)
      formData.append('horario', form.horario)
      formData.append('preco', parseFloat(form.preco))
      if (imagemFile) formData.append('imagem', imagemFile)

      if (modoEdicao) {
        await editarViagem(id, formData)
        toast.success('Viagem atualizada!')
      } else {
        await criarViagem(formData)
        toast.success('Viagem criada!')
      }
      navigate('/admin/viagens')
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
        <h1>{modoEdicao ? 'Editar Viagem' : 'Nova Viagem'}</h1>
      </div>

      <div className="admin-form-card">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label">Ônibus</label>
              <select
                name="onibus_id"
                className="form-select admin-input"
                value={form.onibus_id}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um ônibus</option>
                {onibus.map(o => (
                  <option key={o.id} value={o.id}>
                    {o.identificador} — {o.placa} ({o.tipo}, {o.total_assentos} assentos)
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label">Origem</label>
              <input
                type="text"
                name="origem"
                className="form-control admin-input"
                value={form.origem}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Destino</label>
              <input
                type="text"
                name="destino"
                className="form-control admin-input"
                value={form.destino}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Data</label>
              <input
                type="date"
                name="data"
                className="form-control admin-input"
                value={form.data}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Horário</label>
              <input
                type="time"
                name="horario"
                className="form-control admin-input"
                value={form.horario}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Preço (R$)</label>
              <input
                type="number"
                name="preco"
                className="form-control admin-input"
                value={form.preco}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label">Imagem de capa</label>
              <input
                type="file"
                className="form-control admin-input"
                accept=".jpg,.jpeg,.png,.webp"
                onChange={handleImagemChange}
              />
              {(imagemPreview || imagemAtual) && (
                <img
                  src={imagemPreview || `https://backend-production-a5f4.up.railway.app/uploads/${imagemAtual}`}
                  alt="Pré-visualização"
                  style={{ marginTop: '0.75rem', maxHeight: '180px', borderRadius: '8px', objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div className="admin-form-actions">
            <button
              type="button"
              className="btn admin-btn-secondary"
              onClick={() => navigate('/admin/viagens')}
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
