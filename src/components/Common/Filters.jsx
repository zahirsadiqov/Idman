import { sports } from '../../data/sports'

export default function Filters({ filter, setFilter }) {
  return (
    <div className="filters" aria-label="İdman növünə görə seçim">
      {[{ id: '', name: 'Hamısı' }, ...sports].map(sport => (
        <button key={sport.id} aria-pressed={filter === sport.id}
          onClick={() => setFilter(sport.id)}>{sport.name}</button>
      ))}
    </div>
  )
}
