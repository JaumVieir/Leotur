import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import ViagensPublicas from './pages/ViagensPublicas'
import DetalhesViagem from './pages/DetalhesViagem'
import MinhasReservas from './pages/MinhasReservas'
import Painel from './pages/Painel'
import OnibusLista from './pages/admin/OnibusLista'
import OnibusForm from './pages/admin/OnibusForm'
import ViagensLista from './pages/admin/ViagensLista'
import ViagensForm from './pages/admin/ViagensForm'
import PainelAdmin from './pages/admin/PainelAdmin'

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: { fontFamily: 'inherit', fontSize: '0.9rem' },
        }}
      />
      <Routes>
        <Route path="/" element={<ViagensPublicas />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/viagens" element={<ViagensPublicas />} />
        <Route path="/viagens/:id" element={<DetalhesViagem />} />
        <Route path="/minhas-reservas" element={<MinhasReservas />} />
        <Route path="/painel" element={<Painel />} />
        <Route path="/admin/onibus" element={<OnibusLista />} />
        <Route path="/admin/onibus/novo" element={<OnibusForm />} />
        <Route path="/admin/onibus/:id/editar" element={<OnibusForm />} />
        <Route path="/admin/painel" element={<PainelAdmin />} />
        <Route path="/admin/viagens" element={<ViagensLista />} />
        <Route path="/admin/viagens/nova" element={<ViagensForm />} />
        <Route path="/admin/viagens/:id/editar" element={<ViagensForm />} />
      </Routes>
    </BrowserRouter>
  )
}
