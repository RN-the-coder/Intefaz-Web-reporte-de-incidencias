import { useMemo, useState } from 'react'
import TopBar from './components/TopBar.jsx'
import StatsCard from './components/StatsCard.jsx'
import FilterTabs from './components/FilterTabs.jsx'
import IncidentList from './components/IncidentList.jsx'
import LineStatus from './components/LineStatus.jsx'
import IncidentModal from './components/IncidentModal.jsx'
import { incidents, productionLines } from './data/incidents.js'

function App() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selectedIncident, setSelectedIncident] = useState(null)

  const filteredIncidents = useMemo(() => {
    const query = search.trim().toLowerCase()

    return incidents.filter((incident) => {
      const matchesFilter = activeFilter === 'all' || incident.type === activeFilter
      const matchesSearch = [incident.title, incident.area, incident.line, incident.employee]
        .join(' ')
        .toLowerCase()
        .includes(query)

      return matchesFilter && matchesSearch
    })
  }, [activeFilter, search])

  const pendingCount = incidents.filter((item) => item.status === 'Pendiente').length
  const stoppedLines = productionLines.filter((line) => line.state === 'Detenida').length
  const avgUptime = Math.round(
    productionLines.reduce((total, line) => total + line.uptime, 0) / productionLines.length
  )

  return (
    <main className="appShell">
      <TopBar search={search} setSearch={setSearch} />

      <section className="heroBlock">
        <div>
          <span className="eyebrow">Planta Alma Rosa · demo frontend</span>
          <h2>Panel de control para alertas de producción</h2>
          <p>
            Una interfaz React para visualizar incidentes, filtrar eventos y revisar evidencia
            simulada de cámaras en una planta de empaques.
          </p>
        </div>
        <div className="shiftBox">
          <small>Turno actual</small>
          <strong>6:00 AM - 2:00 PM</strong>
          <span>Supervisor: R. Nivar</span>
        </div>
      </section>

      <section className="statsGrid">
        <StatsCard label="Alertas pendientes" value={pendingCount} helper="requieren revisión" />
        <StatsCard label="Disponibilidad promedio" value={`${avgUptime}%`} helper="últimas 8 horas" />
        <StatsCard label="Líneas detenidas" value={stoppedLines} helper="evento crítico" />
        <StatsCard label="Cámaras activas" value="11/12" helper="una en mantenimiento" />
      </section>

      <FilterTabs activeFilter={activeFilter} setActiveFilter={setActiveFilter} />

      <section className="contentGrid">
        <IncidentList incidents={filteredIncidents} onOpen={setSelectedIncident} />
        <LineStatus lines={productionLines} />
      </section>

      <IncidentModal incident={selectedIncident} onClose={() => setSelectedIncident(null)} />
    </main>
  )
}

export default App
