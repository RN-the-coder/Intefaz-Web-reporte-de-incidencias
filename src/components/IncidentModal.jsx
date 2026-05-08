import { X } from 'lucide-react'

export default function IncidentModal({ incident, onClose }) {
  if (!incident) return null

  return (
    <div className="modalOverlay" onClick={onClose}>
      <article className="modalCard" onClick={(event) => event.stopPropagation()}>
        <div className="modalTop">
          <div>
            <span>{incident.id}</span>
            <h2>{incident.title}</h2>
          </div>
          <button onClick={onClose} aria-label="cerrar"><X size={20} /></button>
        </div>

        <div className="fakeSnapshot">
          <div className="scanLine"></div>
          <p>{incident.camera}</p>
        </div>

        <dl className="detailsGrid">
          <div><dt>Área</dt><dd>{incident.area}</dd></div>
          <div><dt>Línea</dt><dd>{incident.line}</dd></div>
          <div><dt>Empleado</dt><dd>{incident.employee}</dd></div>
          <div><dt>Hora</dt><dd>{incident.time}</dd></div>
          <div><dt>Severidad</dt><dd>{incident.severity}</dd></div>
          <div><dt>Estado</dt><dd>{incident.status}</dd></div>
        </dl>

        <div className="noteBox">
          <strong>Nota de revisión</strong>
          <p>{incident.note}</p>
        </div>
      </article>
    </div>
  )
}
