import './ProgressHeader.css';

function ProgressHeader({ technologies }) {
  const total = technologies.length;
  const completed = technologies.filter(t => t.status === 'completed').length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="progress-header">
      <h2>📊 Прогресс изучения</h2>
      <div className="stats">
        <div className="stat-item">
          <span className="stat-value">{total}</span>
          <span className="stat-label">Всего</span>
        </div>
        <div className="stat-item">
          <span className="stat-value completed-count">{completed}</span>
          <span className="stat-label">Изучено</span>
        </div>
        <div className="stat-item">
          <span className="stat-value progress-value">{progress}%</span>
          <span className="stat-label">Прогресс</span>
        </div>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}>
          <span className="progress-text">{progress}%</span>
        </div>
      </div>
    </div>
  );
}

export default ProgressHeader;