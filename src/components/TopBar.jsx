import { Bell, Factory, Search } from 'lucide-react'

export default function TopBar({ search, setSearch }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brandIcon"><Factory size={22} /></div>
        <div>
          <h1>Factory Watch RD</h1>
          <p>Monitoreo interno · turno mañana</p>
        </div>
      </div>

      <div className="topActions">
        <label className="searchBox">
          <Search size={17} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por línea, área o empleado"
          />
        </label>
        <button className="bellButton" aria-label="alertas">
          <Bell size={19} />
          <span>3</span>
        </button>
      </div>
    </header>
  )
}
