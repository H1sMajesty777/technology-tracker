import React from 'react'
import './SimpleTechCard.css'

function SimpleTechCard({ technology, onStatusChange }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'success'
      case 'in-progress': return 'warning'
      default: return 'default'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return 'Завершено'
      case 'in-progress': return 'В процессе'
      default: return 'Не начато'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return '✅'
      case 'in-progress': return '🔄'
      default: return '⏳'
    }
  }

  const handleStatusChange = (newStatus) => {
    if (onStatusChange) {
      onStatusChange(technology.id, newStatus)
    }
  }

  const getCategoryColor = (category) => {
    const colors = {
      'frontend': '#667eea',
      'backend': '#10ac84',
      'database': '#ff9f43',
      'ui-library': '#ee5a52',
      'language': '#5f27cd',
      'other': '#8395a7'
    }
    return colors[category] || colors.other
  }

  return (
    <div className="simple-tech-card">
      <div className="card-header">
        <div className="tech-title-section">
          <h3>{technology.title}</h3>
          <span 
            className="category-tag"
            style={{ backgroundColor: getCategoryColor(technology.category) }}
          >
            {technology.category}
          </span>
        </div>
        <div className={`status-badge status-${getStatusColor(technology.status)}`}>
          {getStatusIcon(technology.status)} {getStatusText(technology.status)}
        </div>
      </div>

      <div className="card-body">
        <p className="tech-description">{technology.description}</p>
        
        {technology.notes && (
          <div className="tech-notes">
            <strong>📝 Заметки:</strong>
            <p>{technology.notes}</p>
          </div>
        )}
      </div>

      <div className="card-footer">
        <div className="status-controls">
          {technology.status !== 'completed' && (
            <button
              className="btn btn-complete"
              onClick={() => handleStatusChange('completed')}
            >
              Завершить
            </button>
          )}
          
          <button
            className="btn btn-toggle"
            onClick={() => handleStatusChange(
              technology.status === 'in-progress' ? 'not-started' : 'in-progress'
            )}
          >
            {technology.status === 'in-progress' ? 'Приостановить' : 'Начать'}
          </button>
        </div>

        <div className="card-actions">
          <button className="action-btn" title="Редактировать">
            ✏️
          </button>
          <button className="action-btn" title="Добавить заметку">
            📝
          </button>
          <button className="action-btn" title="Поделиться">
            🔗
          </button>
        </div>
      </div>

      <div className="progress-indicator">
        <div 
          className={`progress-bar ${technology.status}`}
          style={{ 
            width: technology.status === 'completed' ? '100%' : 
                   technology.status === 'in-progress' ? '50%' : '0%' 
          }}
        />
      </div>
    </div>
  )
}

export default SimpleTechCard