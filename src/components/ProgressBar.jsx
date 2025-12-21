import './ProgressBar.css'

function ProgressBar({ 
  progress = 0, 
  label = '', 
  color = '#667eea', 
  height = 20, 
  showPercentage = true,
  animated = false,
  showLabel = true,
  type = 'default' // 'default', 'success', 'warning', 'danger', 'info'
}) {
  // Нормализация прогресса (0-100)
  const normalizedProgress = Math.min(100, Math.max(0, progress))
  
  // Цвета для разных типов
  const getColor = () => {
    const colors = {
      default: '#667eea',
      success: '#1dd1a1',
      warning: '#ff9f43',
      danger: '#ff6b6b',
      info: '#00d2d3'
    }
    return colors[type] || color
  }
  
  // Получение иконки для типа
  const getIcon = () => {
    const icons = {
      default: '📊',
      success: '✅',
      warning: '⚠️',
      danger: '❌',
      info: 'ℹ️'
    }
    return icons[type] || '📊'
  }
  
  // Форматирование процента
  const formatPercentage = () => {
    if (type === 'success' && normalizedProgress === 100) return '✅ Завершено'
    if (type === 'danger' && normalizedProgress === 0) return '❌ Не начато'
    return `${normalizedProgress}%`
  }
  
  return (
    <div className="progress-bar-component">
      {/* Заголовок с лейблом и процентом */}
      {(showLabel || showPercentage) && (
        <div className="progress-header">
          {showLabel && label && (
            <div className="progress-label">
              <span className="progress-icon">{getIcon()}</span>
              <span>{label}</span>
            </div>
          )}
          
          {showPercentage && (
            <div className="progress-percentage">
              {formatPercentage()}
            </div>
          )}
        </div>
      )}
      
      {/* Прогресс-бар */}
      <div 
        className="progress-bar-outer"
        style={{ 
          height: `${height}px`,
          borderRadius: `${height / 2}px`
        }}
      >
        <div 
          className={`progress-bar-inner ${animated ? 'animated' : ''}`}
          style={{
            width: `${normalizedProgress}%`,
            backgroundColor: getColor(),
            borderRadius: `${height / 2}px`
          }}
        />
        
        {/* Маркеры прогресса */}
        {type === 'default' && (
          <div className="progress-markers">
            {[0, 25, 50, 75, 100].map(marker => (
              <div 
                key={marker}
                className="progress-marker"
                style={{ left: `${marker}%` }}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Дополнительная информация */}
      <div className="progress-info">
        <div className="progress-stats">
          <span className="stat-label">Прогресс:</span>
          <span className="stat-value">{normalizedProgress}%</span>
        </div>
        
        {type === 'default' && (
          <div className="progress-stages">
            <div className={`stage ${normalizedProgress >= 25 ? 'completed' : ''}`}>
              <span className="stage-dot"></span>
              <span className="stage-label">25%</span>
            </div>
            <div className={`stage ${normalizedProgress >= 50 ? 'completed' : ''}`}>
              <span className="stage-dot"></span>
              <span className="stage-label">50%</span>
            </div>
            <div className={`stage ${normalizedProgress >= 75 ? 'completed' : ''}`}>
              <span className="stage-dot"></span>
              <span className="stage-label">75%</span>
            </div>
            <div className={`stage ${normalizedProgress >= 100 ? 'completed' : ''}`}>
              <span className="stage-dot"></span>
              <span className="stage-label">100%</span>
            </div>
          </div>
        )}
      </div>
      
      {/* Статус */}
      <div className={`progress-status status-${type}`}>
        {getStatusMessage(normalizedProgress, type)}
      </div>
    </div>
  )
}

// Вспомогательная функция для получения статуса
function getStatusMessage(progress, type) {
  if (type === 'success' && progress === 100) return 'Задача успешно завершена'
  if (type === 'danger' && progress === 0) return 'Требуется начать задачу'
  
  if (progress === 0) return 'Не начато'
  if (progress < 25) return 'Только начато'
  if (progress < 50) return 'В процессе'
  if (progress < 75) return 'Хороший прогресс'
  if (progress < 100) return 'Почти завершено'
  return 'Завершено'
}

export default ProgressBar