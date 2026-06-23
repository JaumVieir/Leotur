import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { listarOnibus, desativarOnibus } from '../../services/onibusService'
import logoLeotur from '../../assets/images/Login.png'

const TIPO_LABELS = {
  CONVENCIONAL: 'Convencional',
  EXECUTIVO: 'Executivo',
  SEMI_LEITO: 'Semi-Leito',
  LEITO: 'Leito',
  LEITO_CAMA: 'Leito Cama',
}

export default function OnibusLista() {
  const [onibus, setOnibus] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}')
    if (usuario.perfil !== 'ADMIN') {
      navigate('/')
      return
    }
    carregar()
  }, [])

  function handleSair() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    navigate('/')
  }

  async function carregar() {
    setCarregando(true)
    try {
      const data = await listarOnibus()
      setOnibus(data.onibus)
    } catch (err) {
      toast.error(err.message)
    } finally {
      setCarregando(false)
    }
  }

  async function handleDesativar(id) {
    if (!confirm('Deseja desativar este ônibus?')) return
    try {
      await desativarOnibus(id)
      toast.success('Ônibus desativado!')
      await carregar()
    } catch (err) {
      toast.error(err.message)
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
        <h1>Ônibus</h1>
        <Link to="/admin/onibus/novo" className="btn admin-btn-primary">
          Novo Ônibus
        </Link>
      </div>

      {carregando ? (
        <p className="admin-loading">Carregando...</p>
      ) : (
        <div className="table-responsive">
          <table className="table admin-table mb-0">
            <thead>
              <tr>
                <th>Identificador</th>
                <th>Placa</th>
                <th>Marca</th>
                <th>Modelo</th>
                <th>Tipo</th>
                <th>Assentos</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {onibus.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center text-muted py-4">
                    Nenhum ônibus cadastrado.
                  </td>
                </tr>
              ) : (
                onibus.map(o => (
                  <tr key={o.id}>
                    <td data-label="ID">{o.identificador}</td>
                    <td data-label="Placa">{o.placa}</td>
                    <td data-label="Marca">{o.marca}</td>
                    <td data-label="Modelo">{o.modelo}</td>
                    <td data-label="Tipo">{TIPO_LABELS[o.tipo] || o.tipo}</td>
                    <td data-label="Assentos">{o.total_assentos}</td>
                    <td data-label="Status">
                      <span className={`admin-badge ${o.ativo ? 'badge-ativo' : 'badge-inativo'}`}>
                        {o.ativo ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td data-label="">
                      <div className="admin-actions">
                        <Link
                          to={`/admin/onibus/${o.id}/editar`}
                          className="btn btn-sm admin-btn-secondary"
                        >
                          Editar
                        </Link>
                        {o.ativo && (
                          <button
                            className="btn btn-sm admin-btn-danger"
                            onClick={() => handleDesativar(o.id)}
                          >
                            Desativar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
    </>
  )
}
