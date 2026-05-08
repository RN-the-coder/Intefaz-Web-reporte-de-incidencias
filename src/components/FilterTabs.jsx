const filters = [
  { id: 'all', label: 'Todas' },
  { id: 'line-stop', label: 'Líneas detenidas' },
  { id: 'phone', label: 'Celular' },
  { id: 'ppe', label: 'EPP / Higiene' }
]

export default function FilterTabs({ activeFilter, setActiveFilter }) {
  return (
    <div className="filterTabs">
      {filters.map((filter) => (
        <button
          key={filter.id}
          className={activeFilter === filter.id ? 'active' : ''}
          onClick={() => setActiveFilter(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
