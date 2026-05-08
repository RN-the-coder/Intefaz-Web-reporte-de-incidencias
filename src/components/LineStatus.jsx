export default function LineStatus({ lines }) {
  return (
    <section className="panel">
      <div className="panelHeader smallGap">
        <div>
          <h2>Estado de líneas</h2>
          <p>Resumen operativo del turno.</p>
        </div>
      </div>

      <div className="lineList">
        {lines.map((line) => (
          <article className="lineCard" key={line.name}>
            <div className="lineTop">
              <strong>{line.name}</strong>
              <span className={line.state.toLowerCase()}>{line.state}</span>
            </div>
            <p>{line.product}</p>
            <div className="progressTrack">
              <div style={{ width: `${line.uptime}%` }}></div>
            </div>
            <small>{line.uptime}% disponibilidad</small>
          </article>
        ))}
      </div>
    </section>
  )
}
