import { useEffect, useRef, useState } from 'react'
import { listarAssentos } from '../../services/publicoService'
import './SeletorAssentos.css'

const LAYOUTS = {
  CONVENCIONAL: { esquerda: 2, direita: 2 },
  EXECUTIVO:    { esquerda: 2, direita: 2 },
  SEMI_LEITO:   { esquerda: 2, direita: 2 },
  LEITO:        { esquerda: 2, direita: 1 },
  LEITO_CAMA:   { esquerda: 1, direita: 1 },
}

function classeAssento(status, selecionado) {
  if (selecionado) return 'seletor-assento selecionado'
  if (status === 'LIVRE') return 'seletor-assento livre'
  if (status === 'BLOQUEADO') return 'seletor-assento bloqueado'
  return 'seletor-assento ocupado'
}

function buildLinhas(assentos, layout) {
  const { esquerda, direita } = layout
  const porFileira = esquerda + direita
  const linhas = []
  for (let i = 0; i < assentos.length; i += porFileira) {
    linhas.push(assentos.slice(i, i + porFileira))
  }
  return linhas
}

export default function SeletorAssentos({ viagemId, tipoOnibus, onSelecaoChange }) {
  const [assentos, setAssentos] = useState([])
  const [selecionados, setSelecionados] = useState(new Set())
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const wrapperRef = useRef(null)

  const layout = LAYOUTS[tipoOnibus] || LAYOUTS.CONVENCIONAL

  useEffect(() => {
    async function carregar() {
      try {
        const data = await listarAssentos(viagemId)
        setAssentos(data.assentos)
      } catch (err) {
        setErro(err.message)
      } finally {
        setCarregando(false)
      }
    }
    carregar()
  }, [viagemId])

  useEffect(() => {
    if (!carregando && wrapperRef.current) {
      wrapperRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [carregando])

  function toggleAssento(assento) {
    if (assento.status !== 'LIVRE' && !selecionados.has(assento.numero)) return
    if (assento.status !== 'LIVRE') return

    setSelecionados(prev => {
      const next = new Set(prev)
      if (next.has(assento.numero)) {
        next.delete(assento.numero)
      } else {
        next.add(assento.numero)
      }
      onSelecaoChange?.(Array.from(next).sort((a, b) => a - b))
      return next
    })
  }

  if (carregando) return <p className="seletor-contador">Carregando assentos...</p>
  if (erro) return <p className="seletor-contador" style={{ color: '#dc2626' }}>{erro}</p>

  const linhas = buildLinhas(assentos, layout)
  const totalSelecionados = selecionados.size

  return (
    <div className="seletor-wrapper" ref={wrapperRef}>
      <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 700, color: '#1e293b' }}>
        Escolha seus assentos
      </h3>

      <div className="seletor-onibus">
        <div className="seletor-frente">⬛ Frente do ônibus</div>
        <div className="seletor-grade">
          {linhas.map((linha, li) => {
            const { esquerda } = layout
            const colsEsq = linha.slice(0, esquerda)
            const colsDir = linha.slice(esquerda)
            return (
              <div key={li} className="seletor-linha">
                {colsEsq.map(a => (
                  <div
                    key={a.numero}
                    className={classeAssento(a.status, selecionados.has(a.numero))}
                    onClick={() => toggleAssento(a)}
                    title={`Assento ${a.numero} — ${selecionados.has(a.numero) ? 'Selecionado' : a.status}`}
                  >
                    {a.numero}
                  </div>
                ))}
                <div className="seletor-corredor" />
                {colsDir.map(a => (
                  <div
                    key={a.numero}
                    className={classeAssento(a.status, selecionados.has(a.numero))}
                    onClick={() => toggleAssento(a)}
                    title={`Assento ${a.numero} — ${selecionados.has(a.numero) ? 'Selecionado' : a.status}`}
                  >
                    {a.numero}
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      </div>

      <div className="seletor-legenda">
        <div className="seletor-legenda-item">
          <div className="seletor-legenda-cor livre" /> Livre
        </div>
        <div className="seletor-legenda-item">
          <div className="seletor-legenda-cor selecionado" /> Selecionado
        </div>
        <div className="seletor-legenda-item">
          <div className="seletor-legenda-cor ocupado" /> Ocupado
        </div>
        <div className="seletor-legenda-item">
          <div className="seletor-legenda-cor bloqueado" /> Bloqueado
        </div>
      </div>

    </div>
  )
}
