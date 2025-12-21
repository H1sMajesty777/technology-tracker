import { useState, useEffect } from 'react'
import './WindowSizeTracker.css'

function WindowSizeTracker() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })

  const [screenType, setScreenType] = useState('')
  const [orientation, setOrientation] = useState('')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [resizeCount, setResizeCount] = useState(0)

  // Определение типа экрана
  const getScreenType = (width) => {
    if (width < 576) return '📱 Мобильный (XS)'
    if (width < 768) return '📱 Мобильный (SM)'
    if (width < 992) return '📱 Планшет (MD)'
    if (width < 1200) return '💻 Ноутбук (LG)'
    return '🖥️ Десктоп (XL)'
  }

  // Определение ориентации
  const getOrientation = () => {
    return window.innerHeight > window.innerWidth ? '📐 Вертикальная' : '📐 Горизонтальная'
  }

  // Обработчик изменения размера окна
  const handleResize = () => {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight
    })
    setScreenType(getScreenType(window.innerWidth))
    setOrientation(getOrientation())
    setIsFullscreen(document.fullscreenElement !== null)
    setResizeCount(prev => prev + 1)
  }

  // Обработчик полноэкранного режима
  const handleFullscreenChange = () => {
    setIsFullscreen(document.fullscreenElement !== null)
  }

  // Переключение полноэкранного режима
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log(`Ошибка включения полноэкранного режима: ${err.message}`)
      })
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
    }
  }

  // Копирование размеров в буфер обмена
  const copyToClipboard = () => {
    const text = `Ширина: ${windowSize.width}px, Высота: ${windowSize.height}px`
    navigator.clipboard.writeText(text).then(() => {
      alert('Размеры скопированы в буфер обмена!')
    }).catch(err => {
      console.error('Ошибка копирования: ', err)
    })
  }

  // Сброс счетчика изменений
  const resetCounter = () => {
    setResizeCount(0)
  }

  useEffect(() => {
    // Инициализация
    setScreenType(getScreenType(window.innerWidth))
    setOrientation(getOrientation())

    // Добавление слушателей
    window.addEventListener('resize', handleResize)
    document.addEventListener('fullscreenchange', handleFullscreenChange)

    // Очистка
    return () => {
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
    }
  }, [])

  // Определение цвета типа экрана
  const getScreenTypeColor = (type) => {
    if (type.includes('Мобильный')) return '#667eea'
    if (type.includes('Планшет')) return '#1dd1a1'
    if (type.includes('Ноутбук')) return '#ff9f43'
    if (type.includes('Десктоп')) return '#5f27cd'
    return '#6c757d'
  }

  return (
    <div className="window-tracker">
      <div className="tracker-header">
        <h2>📐 Отслеживание размеров окна</h2>
        <div className="header-actions">
          <button 
            onClick={toggleFullscreen} 
            className="fullscreen-btn"
            title={isFullscreen ? 'Выйти из полноэкранного режима' : 'Войти в полноэкранный режим'}
          >
            {isFullscreen ? '📺' : '📺'}
          </button>
          <button 
            onClick={copyToClipboard} 
            className="copy-btn"
            title="Скопировать размеры"
          >
            📋
          </button>
        </div>
      </div>

      {/* Основная информация */}
      <div className="size-display">
        <div className="size-item width">
          <div className="size-label">Ширина</div>
          <div className="size-value">{windowSize.width}px</div>
          <div className="size-bar-container">
            <div 
              className="size-bar" 
              style={{ 
                width: `${Math.min(100, (windowSize.width / 1920) * 100)}%`,
                backgroundColor: getScreenTypeColor(screenType)
              }}
            />
          </div>
          <div className="size-comparison">
            {windowSize.width < 1920 ? (
              <span>{(1920 - windowSize.width)}px меньше Full HD</span>
            ) : (
              <span>{(windowSize.width - 1920)}px больше Full HD</span>
            )}
          </div>
        </div>

        <div className="size-separator">×</div>

        <div className="size-item height">
          <div className="size-label">Высота</div>
          <div className="size-value">{windowSize.height}px</div>
          <div className="size-bar-container">
            <div 
              className="size-bar" 
              style={{ 
                width: `${Math.min(100, (windowSize.height / 1080) * 100)}%`,
                backgroundColor: getScreenTypeColor(screenType)
              }}
            />
          </div>
          <div className="size-comparison">
            {windowSize.height < 1080 ? (
              <span>{(1080 - windowSize.height)}px меньше Full HD</span>
            ) : (
              <span>{(windowSize.height - 1080)}px больше Full HD</span>
            )}
          </div>
        </div>
      </div>

      {/* Дополнительная информация */}
      <div className="info-grid">
        <div className="info-card">
          <div className="info-icon">📱</div>
          <div className="info-content">
            <h3>Тип экрана</h3>
            <p 
              className="info-value"
              style={{ color: getScreenTypeColor(screenType) }}
            >
              {screenType}
            </p>
            <div className="resolution-info">
              Разрешение: {windowSize.width}×{windowSize.height}
            </div>
          </div>
        </div>

        <div className="info-card">
          <div className="info-icon">📐</div>
          <div className="info-content">
            <h3>Ориентация</h3>
            <p className="info-value">{orientation}</p>
            <div className="aspect-ratio">
              Соотношение: {calculateAspectRatio(windowSize.width, windowSize.height)}
            </div>
          </div>
        </div>

        <div className="info-card">
          <div className="info-icon">🔄</div>
          <div className="info-content">
            <h3>Изменения размера</h3>
            <div className="counter-container">
              <span className="counter-value">{resizeCount}</span>
              <button 
                onClick={resetCounter}
                className="reset-counter-btn"
                title="Сбросить счетчик"
              >
                🔄
              </button>
            </div>
            <div className="counter-label">
              раз окно было изменено
            </div>
          </div>
        </div>

        <div className="info-card">
          <div className="info-icon">📊</div>
          <div className="info-content">
            <h3>Плотность пикселей</h3>
            <p className="info-value">{window.devicePixelRatio.toFixed(2)}x</p>
            <div className="density-info">
              {window.devicePixelRatio > 1 ? 'Высокая' : 'Стандартная'} плотность
            </div>
          </div>
        </div>
      </div>

      {/* График изменения размеров */}
      <div className="history-section">
        <h3>История изменений</h3>
        <div className="history-chart">
          <div className="chart-labels">
            <span>0px</span>
            <span>500px</span>
            <span>1000px</span>
            <span>1500px</span>
            <span>2000px</span>
          </div>
          <div className="chart-bars">
            <div 
              className="chart-bar width-bar"
              style={{ width: `${(windowSize.width / 2000) * 100}%` }}
            >
              <span className="bar-label">Ширина</span>
            </div>
            <div 
              className="chart-bar height-bar"
              style={{ width: `${(windowSize.height / 2000) * 100}%` }}
            >
              <span className="bar-label">Высота</span>
            </div>
          </div>
        </div>
      </div>

      {/* Информация о текущем состоянии */}
      <div className="status-info">
        <div className={`status-indicator ${isFullscreen ? 'active' : ''}`}>
          <span className="status-icon">{isFullscreen ? '✅' : '⭕'}</span>
          <span className="status-text">
            {isFullscreen ? 'Полноэкранный режим' : 'Оконный режим'}
          </span>
        </div>
        
        <div className="viewport-info">
          <strong>Viewport:</strong> {document.documentElement.clientWidth}×{document.documentElement.clientHeight}px
        </div>

        <div className="user-agent-info">
          <small>User Agent: {navigator.userAgent.substring(0, 50)}...</small>
        </div>
      </div>

      {/* Подсказки */}
      <div className="hints">
        <h4>💡 Подсказки:</h4>
        <ul>
          <li>Измените размер окна браузера для обновления данных</li>
          <li>Используйте F11 для полноэкранного режима</li>
          <li>Данные обновляются в реальном времени</li>
          <li>Информация сохраняется только во время сессии</li>
        </ul>
      </div>
    </div>
  )
}

// Вспомогательная функция для расчета соотношения сторон
function calculateAspectRatio(width, height) {
  const gcd = (a, b) => b === 0 ? a : gcd(b, a % b)
  const divisor = gcd(width, height)
  return `${width / divisor}:${height / divisor}`
}

export default WindowSizeTracker