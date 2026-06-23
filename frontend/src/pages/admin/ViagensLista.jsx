import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { listarViagens, alterarStatus } from '../../services/viagensService'
import logoLeotur from '../../assets/images/Login.png'

const STATUS_OPCOES = ['ATIVA', 'PAUSADA', 'FINALIZADA', 'SUSPENSA', 'CANCELADA']

function formatarData(data) {
  const dateStr = data.split('T')[0]
  const [ano, mes, dia] = dateStr.split('-')
  return `${dia}/${mes}/${ano}`
}

function formatarPreco(preco) {
  return Number(preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function ViagensLista() {
  const [viagens, setViagens] = useState([])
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
      const data = await listarViagens()
      setViagens(data.viagens)
    } catch (err) {
      toast.error(err.message)
    } finally {
      setCarregando(false)
    }
  }

  async function handleAlterarStatus(id, novoStatus) {
    try {
      await alterarStatus(id, novoStatus)
      setViagens(prev => prev.map(v => v.id === id ? { ...v, status: novoStatus } : v))
      toast.success('Status atualizado!')
    } catch (err) {
      toast.error(err.message)
      carregar()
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
        <h1>Viagens</h1>
        <Link to="/admin/viagens/nova" className="btn admin-btn-primary">
          Nova Viagem
        </Link>
      </div>

      {carregando ? (
        <p className="admin-loading">Carregando...</p>
      ) : (
        <div className="table-responsive">
          <table className="table admin-table mb-0">
            <thead>
              <tr>
                <th>Origem</th>
                <th>Destino</th>
                <th>Data</th>
                <th>Horário</th>
                <th>Preço</th>
                <th>Ônibus</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {viagens.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center text-muted py-4">
                    Nenhuma viagem cadastrada.
                  </td>
                </tr>
              ) : (
                viagens.map(v => (
                  <tr key={v.id}>
                    <td data-label="Origem">{v.origem}</td>
                    <td data-label="Destino">{v.destino}</td>
                    <td data-label="Data">{formatarData(v.data)}</td>
                    <td data-label="Horário">{v.horario.slice(0, 5)}</td>
                    <td data-label="Preço">{formatarPreco(v.preco)}</td>
                    <td data-label="Ônibus">{v.onibus_identificador}</td>
                    <td data-label="Status">
                      <select
                        className={`form-select form-select-sm viagem-status-select status-${v.status.toLowerCase()}`}
                        value={v.status}
                        onChange={e => handleAlterarStatus(v.id, e.target.value)}
                      >
                        {STATUS_OPCOES.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td data-label="">
                      <Link
                        to={`/admin/viagens/${v.id}/editar`}
                        className="btn btn-sm admin-btn-secondary"
                      >
                        Editar
                      </Link>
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
