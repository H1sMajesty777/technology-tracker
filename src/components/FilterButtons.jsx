import './FilterButtons.css';

function FilterButtons({ activeFilter, setActiveFilter }) {
  const filters = [
    { key: 'all', label: 'Все', emoji: '📚' },
    { key: 'not-started', label: 'Не начатые', emoji: '❌' },
    { key: 'in-progress', label: 'В процессе', emoji: '⏳' },
    { key: 'completed', label: 'Завершённые', emoji: '✅' },
  ];

  return (
    <div className="filter-buttons">
      <h4>Фильтр по статусу:</h4>
      <div className="filter-options">
        {filters.map(filter => (
          <button
            key={filter.key}
            className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.key)}
          >
            <span className="emoji">{filter.emoji}</span>
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterButtons;