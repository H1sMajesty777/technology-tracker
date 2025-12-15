import './QuickActions.css';

function QuickActions({ onMarkAllCompleted, onResetAll, onRandomSelect, technologies }) {
  const notStartedCount = technologies.filter(t => t.status === 'not-started').length;
  
  return (
    <div className="quick-actions">
      <h3>⚡ Быстрые действия</h3>
      <div className="action-buttons">
        <button onClick={onMarkAllCompleted} className="action-btn success">
          ✅ Отметить все как выполненные
        </button>
        <button onClick={onResetAll} className="action-btn warning">
          🔄 Сбросить все статусы
        </button>
        <button 
          onClick={onRandomSelect} 
          className="action-btn info"
          disabled={notStartedCount === 0}
          title={notStartedCount === 0 ? 'Все технологии уже начаты или завершены' : ''}
        >
          🎲 Случайный выбор технологии ({notStartedCount} доступно)
        </button>
      </div>
    </div>
  );
}

export default QuickActions;