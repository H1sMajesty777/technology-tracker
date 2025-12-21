import { useState } from 'react'
import './QuickActions.css'

function QuickActions({ 
  technologies = [], 
  onMarkAllCompleted, 
  onResetAll, 
  onExport, 
  onImport 
}) {
  const [isImporting, setIsImporting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [actionType, setActionType] = useState('')
  const [selectedAction, setSelectedAction] = useState(null)

  const completedCount = technologies.filter(t => t.status === 'completed').length
  const inProgressCount = technologies.filter(t => t.status === 'in-progress').length
  const notStartedCount = technologies.filter(t => t.status === 'not-started').length

  const actions = [
    {
      id: 'mark-all',
      title: 'Отметить все как выполненные',
      description: 'Изменит статус всех технологий на "Завершено"',
      icon: '✅',
      color: '#1dd1a1',
      disabled: technologies.length === 0 || completedCount === technologies.length,
      onClick: () => handleAction('mark-all')
    },
    {
      id: 'reset-all',
      title: 'Сбросить все статусы',
      description: 'Вернет все технологии в статус "Не начато"',
      icon: '🔄',
      color: '#667eea',
      disabled: technologies.length === 0 || notStartedCount === technologies.length,
      onClick: () => handleAction('reset-all')
    },
    {
      id: 'export',
      title: 'Экспорт данных',
      description: 'Скачать все данные в JSON формате',
      icon: '📤',
      color: '#ff9f43',
      disabled: technologies.length === 0,
      onClick: () => handleAction('export')
    },
    {
      id: 'import',
      title: 'Импорт данных',
      description: 'Загрузить данные из файла',
      icon: '📥',
      color: '#5f27cd',
      onClick: () => handleAction('import')
    },
    {
      id: 'random',
      title: 'Случайный выбор',
      description: 'Выбрать случайную технологию для изучения',
      icon: '🎲',
      color: '#00d2d3',
      disabled: technologies.length === 0 || notStartedCount === 0,
      onClick: () => handleAction('random')
    },
    {
      id: 'stats',
      title: 'Показать статистику',
      description: 'Подробная статистика по прогрессу',
      icon: '📊',
      color: '#ff6b6b',
      disabled: technologies.length === 0,
      onClick: () => handleAction('stats')
    }
  ]

  const handleAction = (actionId) => {
    setSelectedAction(actionId)
    
    if (actionId === 'mark-all' || actionId === 'reset-all') {
      setActionType(actionId)
      setShowConfirm(true)
    } else if (actionId === 'export') {
      handleExport()
    } else if (actionId === 'import') {
      handleImport()
    } else if (actionId === 'random') {
      handleRandomSelect()
    } else if (actionId === 'stats') {
      handleShowStats()
    }
  }

  const handleConfirm = () => {
    if (actionType === 'mark-all' && onMarkAllCompleted) {
      onMarkAllCompleted()
    } else if (actionType === 'reset-all' && onResetAll) {
      onResetAll()
    }
    setShowConfirm(false)
    setActionType('')
  }

  const handleCancel = () => {
    setShowConfirm(false)
    setActionType('')
  }

  const handleExport = () => {
    if (onExport) {
      onExport()
    } else {
      // Стандартный экспорт
      const data = {
        exportedAt: new Date().toISOString(),
        totalItems: technologies.length,
        technologies: technologies
      }
      
      const dataStr = JSON.stringify(data, null, 2)
      const blob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      
      const link = document.createElement('a')
      link.href = url
      link.download = `technologies_export_${new Date().toISOString().split('T')[0]}.json`
      link.click()
      
      URL.revokeObjectURL(url)
      
      showNotification('✅ Данные успешно экспортированы')
    }
  }

  const handleImport = () => {
    if (onImport) {
      onImport()
    } else {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = '.json'
      
      input.onchange = (e) => {
        const file = e.target.files[0]
        if (file) {
          setIsImporting(true)
          
          const reader = new FileReader()
          reader.onload = (event) => {
            try {
              const imported = JSON.parse(event.target.result)
              console.log('Импортированные данные:', imported)
              showNotification('✅ Данные успешно импортированы')
            } catch (error) {
              showNotification('❌ Ошибка импорта данных')
            } finally {
              setIsImporting(false)
            }
          }
          reader.readAsText(file)
        }
      }
      
      input.click()
    }
  }

  const handleRandomSelect = () => {
    const notStartedTechs = technologies.filter(t => t.status === 'not-started')
    
    if (notStartedTechs.length === 0) {
      showNotification('❌ Нет технологий для случайного выбора')
      return
    }
    
    const randomIndex = Math.floor(Math.random() * notStartedTechs.length)
    const selectedTech = notStartedTechs[randomIndex]
    
    showNotification(`🎲 Рекомендуем изучить: ${selectedTech.title}`)
  }

  const handleShowStats = () => {
    const stats = {
      total: technologies.length,
      completed: completedCount,
      inProgress: inProgressCount,
      notStarted: notStartedCount,
      completionRate: technologies.length > 0 
        ? Math.round((completedCount / technologies.length) * 100) 
        : 0
    }
    
    const message = `
📊 Статистика:
✅ Завершено: ${stats.completed} (${stats.completionRate}%)
🔄 В процессе: ${stats.inProgress}
⏳ Не начато: ${stats.notStarted}
📈 Общий прогресс: ${stats.completionRate}%
    `.trim()
    
    alert(message)
  }

  const showNotification = (message) => {
    // В реальном приложении можно использовать toast-уведомления
    const notification = document.createElement('div')
    notification.className = 'action-notification'
    notification.textContent = message
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #1dd1a1;
      color: white;
      padding: 15px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
      z-index: 1000;
      animation: slideIn 0.3s ease;
    `
    
    document.body.appendChild(notification)
    
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease'
      setTimeout(() => {
        document.body.removeChild(notification)
      }, 300)
    }, 3000)
  }

  return (
    <div className="quick-actions">
      <div className="actions-header">
        <h2>⚡ Быстрые действия</h2>
        <div className="stats-summary">
          <div className="stat-badge completed">
            <span className="stat-icon">✅</span>
            <span className="stat-count">{completedCount}</span>
          </div>
          <div className="stat-badge in-progress">
            <span className="stat-icon">🔄</span>
            <span className="stat-count">{inProgressCount}</span>
          </div>
          <div className="stat-badge not-started">
            <span className="stat-icon">⏳</span>
            <span className="stat-count">{notStartedCount}</span>
          </div>
        </div>
      </div>

      <div className="actions-grid">
        {actions.map(action => (
          <button
            key={action.id}
            className={`action-card ${selectedAction === action.id ? 'selected' : ''}`}
            onClick={action.onClick}
            disabled={action.disabled || isImporting}
            style={{ '--action-color': action.color }}
          >
            <div className="action-icon" style={{ backgroundColor: action.color }}>
              {action.icon}
            </div>
            
            <div className="action-content">
              <h3>{action.title}</h3>
              <p>{action.description}</p>
              
              {action.id === 'mark-all' && completedCount > 0 && (
                <div className="action-info">
                  Уже завершено: {completedCount} из {technologies.length}
                </div>
              )}
              
              {action.id === 'random' && notStartedCount > 0 && (
                <div className="action-info">
                  Доступно для выбора: {notStartedCount}
                </div>
              )}
            </div>
            
            {isImporting && action.id === 'import' && (
              <div className="action-loading">
                <div className="spinner-small"></div>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Модальное окно подтверждения */}
      {showConfirm && (
        <div className="confirm-modal">
          <div className="confirm-content">
            <div className="confirm-icon">
              {actionType === 'mark-all' ? '✅' : '🔄'}
            </div>
            
            <h3>
              {actionType === 'mark-all' 
                ? 'Отметить все как выполненные?' 
                : 'Сбросить все статусы?'}
            </h3>
            
            <p>
              {actionType === 'mark-all'
                ? `Будут отмечены как завершенные ${technologies.length} технологий. Это действие нельзя отменить.`
                : `Все ${technologies.length} технологий вернутся в статус "Не начато". Прогресс будет сброшен.`}
            </p>
            
            <div className="confirm-stats">
              <div className="confirm-stat">
                <span className="stat-label">Всего технологий:</span>
                <span className="stat-value">{technologies.length}</span>
              </div>
              
              {actionType === 'mark-all' && (
                <div className="confirm-stat">
                  <span className="stat-label">Будут завершены:</span>
                  <span className="stat-value">{technologies.length - completedCount}</span>
                </div>
              )}
              
              {actionType === 'reset-all' && (
                <div className="confirm-stat">
                  <span className="stat-label">Текущий прогресс:</span>
                  <span className="stat-value">
                    {Math.round((completedCount / technologies.length) * 100)}%
                  </span>
                </div>
              )}
            </div>
            
            <div className="confirm-actions">
              <button onClick={handleCancel} className="btn-cancel">
                ❌ Отмена
              </button>
              <button onClick={handleConfirm} className="btn-confirm">
                {actionType === 'mark-all' ? '✅ Подтвердить' : '🔄 Сбросить'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Горячие клавиши */}
      <div className="hotkeys-info">
        <h4>⌨️ Горячие клавиши:</h4>
        <div className="hotkeys-grid">
          <div className="hotkey-item">
            <kbd>Ctrl</kbd> + <kbd>E</kbd>
            <span>Экспорт</span>
          </div>
          <div className="hotkey-item">
            <kbd>Ctrl</kbd> + <kbd>I</kbd>
            <span>Импорт</span>
          </div>
          <div className="hotkey-item">
            <kbd>Ctrl</kbd> + <kbd>M</kbd>
            <span>Отметить все</span>
          </div>
          <div className="hotkey-item">
            <kbd>Ctrl</kbd> + <kbd>R</kbd>
            <span>Сбросить</span>
          </div>
        </div>
      </div>

      {/* Статус */}
      <div className="actions-status">
        {technologies.length === 0 ? (
          <div className="status-empty">
            📭 Нет данных для действий
          </div>
        ) : isImporting ? (
          <div className="status-importing">
            <div className="spinner"></div>
            Импорт данных...
          </div>
        ) : (
          <div className="status-ready">
            ✅ Готово к действиям: {technologies.length} технологий
          </div>
        )}
      </div>
    </div>
  )
}

export default QuickActions