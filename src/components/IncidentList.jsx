import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react'

const icons = {
  Pendiente: <Clock size={17} />,
  Revisado: <AlertTriangle size={17} />,
  Corregido: <CheckCircle2 size={17} />
}

export default function IncidentList({ incidents, onOpen }) {
  return (
    <section className="panel incidentPanel">
      <div className="panelHeader">
        <div>
          <h2>Alertas recientes</h2>
          <p>Eventos detectados por cámaras y sensores simulados.</p>
        </div>
        <span>{incidents.length} registros</span>
      </div>

      <div className="incidentList">
        {incidents.map((incident) => (
          <button className="incidentRow" key={incident.id} onClick={() => onOpen(incident)}>
            <div className={`severity ${incident.severity.toLowerCase()}`}></div>
            <div className="incidentMain">
              <strong>{incident.title}</strong>
              <small>{incident.area} · {incident.line}</small>
            </div>
            <div className="incidentMeta">
              <span>{incident.time}</span>
              <em>{incident.status} {icons[incident.status]}</em>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
