import React, { useState } from 'react'
import './Dashboard.css'

function Dashboard({ technologies }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [notificationCount] = useState(3)

  // Расчет статистики
  const stats = {
    total: technologies.length,
    completed: technologies.filter(t => t.status === 'completed').length,
    inProgress: technologies.filter(t => t.status === 'in-progress').length,
    notStarted: technologies.filter(t => t.status === 'not-started').length
  }

  const completionPercentage = stats.total > 0 
    ? Math.round((stats.completed / stats.total) * 100) 
    : 0

  // Категории
  const categories = {
    'frontend': technologies.filter(t => t.category === 'frontend').length,
    'backend': technologies.filter(t => t.category === 'backend').length,
    'database': technologies.filter(t => t.category === 'database').length,
    'language': technologies.filter(t => t.category === 'language').length,
    'ui-library': technologies.filter(t => t.category === 'ui-library').length,
    'other': technologies.filter(t => !['frontend', 'backend', 'database', 'language', 'ui-library'].includes(t.category)).length
  }

  // Последние технологии
  const recentTechnologies = [...technologies]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5)

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return '✅'
      case 'in-progress': return '🔄'
      default: return '⏳'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#10ac84'
      case 'in-progress': return '#ff9f43'
      default: return '#6c757d'
    }
  }

  const getCategoryColor = (category) => {
    const colors = {
      'frontend': '#667eea',
      'backend': '#1dd1a1',
      'database': '#ff9f43',
      'language': '#5f27cd',
      'ui-library': '#ee5a52',
      'other': '#8395a7'
    }
    return colors[category] || colors.other
  }

  return (
    <div className="dashboard">
      {/* Шапка */}
      <div className="dashboard-header">
        <h2>📊 Панель управления технологиями</h2>
        <div className="header-actions">
          <button className="notification-btn">
            🔔
            {notificationCount > 0 && (
              <span className="notification-badge">{notificationCount}</span>
            )}
          </button>
          <button className="refresh-btn">🔄 Обновить</button>
        </div>
      </div>

      {/* Вкладки */}
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Обзор
        </button>
        <button 
          className={`tab ${activeTab === 'statistics' ? 'active' : ''}`}
          onClick={() => setActiveTab('statistics')}
        >
          Статистика
        </button>
        <button 
          className={`tab ${activeTab === 'categories' ? 'active' : ''}`}
          onClick={() => setActiveTab('categories')}
        >
          Категории
        </button>
      </div>

      {/* Контент вкладок */}
      <div className="tab-content">
        {activeTab === 'overview' && (
          <div className="overview-tab">
            {/* Статистические карточки */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'rgba(29, 209, 161, 0.1)' }}>✅</div>
                <div className="stat-info">
                  <h3>{stats.completed}</h3>
                  <p>Завершено</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'rgba(255, 159, 67, 0.1)' }}>🔄</div>
                <div className="stat-info">
                  <h3>{stats.inProgress}</h3>
                  <p>В процессе</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'rgba(108, 117, 125, 0.1)' }}>⏳</div>
                <div className="stat-info">
                  <h3>{stats.notStarted}</h3>
                  <p>Не начато</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'rgba(102, 126, 234, 0.1)' }}>📊</div>
                <div className="stat-info">
                  <h3>{stats.total}</h3>
                  <p>Всего</p>
                </div>
              </div>
            </div>

            {/* Прогресс */}
            <div className="progress-section">
              <h3>Общий прогресс: {completionPercentage}%</h3>
              <div className="progress-bar-container">
                <div 
                  className="progress-bar-fill"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
              <div className="progress-labels">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Последние технологии */}
            <div className="recent-section">
              <h3>Недавно добавленные</h3>
              <div className="recent-list">
                {recentTechnologies.map(tech => (
                  <div key={tech.id} className="recent-item">
                    <div className="recent-item-header">
                      <h4>{tech.title}</h4>
                      <span 
                        className="status-tag"
                        style={{ 
                          background: `rgba(${hexToRgb(getStatusColor(tech.status))}, 0.1)`,
                          color: getStatusColor(tech.status),
                          borderColor: getStatusColor(tech.status)
                        }}
                      >
                        {getStatusIcon(tech.status)} {tech.status === 'completed' ? 'Завершено' : 
                         tech.status === 'in-progress' ? 'В процессе' : 'Не начато'}
                      </span>
                    </div>
                    <p className="recent-category">
                      <span 
                        className="category-dot"
                        style={{ backgroundColor: getCategoryColor(tech.category) }}
                      />
                      {tech.category}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'statistics' && (
          <div className="statistics-tab">
            <h3>📈 Детальная статистика</h3>
            
            <div className="stats-details">
              <div className="stats-chart">
                <div className="chart-row">
                  <span>Завершено</span>
                  <div className="chart-bar-container">
                    <div 
                      className="chart-bar"
                      style={{ 
                        width: `${(stats.completed / stats.total) * 100 || 0}%`,
                        backgroundColor: '#10ac84'
                      }}
                    />
                  </div>
                  <span>{stats.completed} ({stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%)</span>
                </div>
                
                <div className="chart-row">
                  <span>В процессе</span>
                  <div className="chart-bar-container">
                    <div 
                      className="chart-bar"
                      style={{ 
                        width: `${(stats.inProgress / stats.total) * 100 || 0}%`,
                        backgroundColor: '#ff9f43'
                      }}
                    />
                  </div>
                  <span>{stats.inProgress} ({stats.total > 0 ? Math.round((stats.inProgress / stats.total) * 100) : 0}%)</span>
                </div>
                
                <div className="chart-row">
                  <span>Не начато</span>
                  <div className="chart-bar-container">
                    <div 
                      className="chart-bar"
                      style={{ 
                        width: `${(stats.notStarted / stats.total) * 100 || 0}%`,
                        backgroundColor: '#6c757d'
                      }}
                    />
                  </div>
                  <span>{stats.notStarted} ({stats.total > 0 ? Math.round((stats.notStarted / stats.total) * 100) : 0}%)</span>
                </div>
              </div>

              <div className="stats-numbers">
                <div className="number-item">
                  <div className="number-value">{stats.total}</div>
                  <div className="number-label">Всего технологий</div>
                </div>
                <div className="number-item">
                  <div className="number-value">{stats.completed}</div>
                  <div className="number-label">Завершено</div>
                </div>
                <div className="number-item">
                  <div className="number-value">{stats.inProgress}</div>
                  <div className="number-label">В процессе</div>
                </div>
                <div className="number-item">
                  <div className="number-value">{completionPercentage}%</div>
                  <div className="number-label">Процент выполнения</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="categories-tab">
            <h3>🗂️ Распределение по категориям</h3>
            
            <div className="categories-grid">
              {Object.entries(categories).map(([category, count]) => (
                count > 0 && (
                  <div key={category} className="category-card">
                    <div 
                      className="category-header"
                      style={{ backgroundColor: getCategoryColor(category) }}
                    >
                      <h4>{category}</h4>
                      <span className="category-count">{count}</span>
                    </div>
                    <div className="category-body">
                      <div className="category-progress">
                        <div 
                          className="category-progress-bar"
                          style={{ 
                            width: `${(count / stats.total) * 100}%`,
                            backgroundColor: getCategoryColor(category)
                          }}
                        />
                      </div>
                      <p>{Math.round((count / stats.total) * 100)}% от общего количества</p>
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? 
    `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` 
    : '108, 117, 125'
}

export default Dashboard