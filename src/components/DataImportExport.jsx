import { useState, useEffect } from 'react'
import './DataImportExport.css'

function DataImportExport() {
  const [technologies, setTechnologies] = useState([])
  const [status, setStatus] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const [importedData, setImportedData] = useState(null)

  // Загрузка данных из localStorage при монтировании
  useEffect(() => {
    loadFromLocalStorage()
  }, [])

  // Функция загрузки данных из localStorage
  const loadFromLocalStorage = () => {
    try {
      const saved = localStorage.getItem('technologies')
      if (saved) {
        const parsed = JSON.parse(saved)
        setTechnologies(parsed)
        setStatus('✅ Данные загружены из localStorage')
        setTimeout(() => setStatus(''), 3000)
      }
    } catch (error) {
      setStatus('❌ Ошибка загрузки данных из localStorage')
      console.error('Ошибка загрузки:', error)
    }
  }

  // Функция сохранения данных в localStorage
  const saveToLocalStorage = () => {
    try {
      localStorage.setItem('technologies', JSON.stringify(technologies))
      setStatus('💾 Данные сохранены в localStorage')
      setTimeout(() => setStatus(''), 3000)
    } catch (error) {
      setStatus('❌ Ошибка сохранения данных')
      console.error('Ошибка сохранения:', error)
    }
  }

  // Экспорт данных в JSON-файл
  const exportToJSON = () => {
    try {
      if (technologies.length === 0) {
        setStatus('📭 Нет данных для экспорта')
        setTimeout(() => setStatus(''), 3000)
        return
      }

      // Добавляем метаданные к данным
      const exportData = {
        meta: {
          exportedAt: new Date().toISOString(),
          version: '1.0',
          totalItems: technologies.length
        },
        data: technologies
      }

      const dataStr = JSON.stringify(exportData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      
      const link = document.createElement('a')
      link.href = url
      link.download = `technologies_${new Date().toISOString().split('T')[0]}.json`
      
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      URL.revokeObjectURL(url)

      setStatus('📤 Данные экспортированы в JSON файл')
      setTimeout(() => setStatus(''), 3000)
    } catch (error) {
      setStatus('❌ Ошибка экспорта данных')
      console.error('Ошибка экспорта:', error)
    }
  }

  // Импорт данных из JSON-файла
  const importFromJSON = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result)

        // Поддерживаем два формата: массив напрямую или объект с data
        let dataToImport
        if (Array.isArray(imported)) {
          dataToImport = imported
        } else if (imported.data && Array.isArray(imported.data)) {
          dataToImport = imported.data
          setImportedData({
            meta: imported.meta || {},
            stats: {
              total: imported.data.length,
              categories: countCategories(imported.data)
            }
          })
        } else {
          throw new Error('Неверный формат данных')
        }

        // Валидация данных
        if (!isValidData(dataToImport)) {
          throw new Error('Некорректная структура данных')
        }

        setTechnologies(dataToImport)
        setStatus(`📥 Импортировано ${dataToImport.length} технологий`)
        setTimeout(() => setStatus(''), 3000)
      } catch (error) {
        setStatus(`❌ Ошибка импорта: ${error.message}`)
        console.error('Ошибка импорта:', error)
      }
    }

    reader.readAsText(file)
    event.target.value = ''
  }

  // Валидация импортированных данных
  const isValidData = (data) => {
    if (!Array.isArray(data)) return false
    
    return data.every(item => 
      item && 
      typeof item === 'object' && 
      item.title && 
      typeof item.title === 'string' &&
      item.category && 
      typeof item.category === 'string'
    )
  }

  // Подсчет категорий
  const countCategories = (data) => {
    const categories = {}
    data.forEach(item => {
      categories[item.category] = (categories[item.category] || 0) + 1
    })
    return categories
  }

  // Обработчики drag-and-drop
  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files[0]
    if (file && file.type === 'application/json') {
      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target.result)
          let dataToImport
          
          if (Array.isArray(imported)) {
            dataToImport = imported
          } else if (imported.data && Array.isArray(imported.data)) {
            dataToImport = imported.data
          } else {
            throw new Error('Неверный формат данных')
          }

          if (isValidData(dataToImport)) {
            setTechnologies(dataToImport)
            setStatus(`📥 Импортировано ${dataToImport.length} технологий (через Drag & Drop)`)
            setTimeout(() => setStatus(''), 3000)
          } else {
            throw new Error('Некорректная структура данных')
          }
        } catch (error) {
          setStatus('❌ Ошибка импорта через Drag & Drop')
          console.error('Ошибка импорта:', error)
        }
      }
      reader.readAsText(file)
    }
  }

  // Очистка всех данных
  const clearAllData = () => {
    if (window.confirm('Вы уверены, что хотите удалить все данные?')) {
      setTechnologies([])
      localStorage.removeItem('technologies')
      setImportedData(null)
      setStatus('🗑️ Все данные удалены')
      setTimeout(() => setStatus(''), 3000)
    }
  }

  // Создание примера данных
  const createSampleData = () => {
    const sampleTechs = [
      {
        id: 1,
        title: 'React',
        description: 'Библиотека для создания пользовательских интерфейсов',
        category: 'frontend',
        status: 'completed',
        notes: 'Изучены хуки, компоненты и контекст'
      },
      {
        id: 2,
        title: 'Node.js',
        description: 'Среда выполнения JavaScript на сервере',
        category: 'backend',
        status: 'in-progress',
        notes: 'Работа с Express.js и базами данных'
      },
      {
        id: 3,
        title: 'TypeScript',
        description: 'Типизированное надмножество JavaScript',
        category: 'language',
        status: 'not-started',
        notes: ''
      }
    ]
    
    setTechnologies(sampleTechs)
    setStatus('🎯 Загружены примеры данных')
    setTimeout(() => setStatus(''), 3000)
  }

  return (
    <div className="data-import-export">
      <h1>🔄 Импорт и экспорт данных</h1>

      {/* Статусное сообщение */}
      {status && (
        <div className={`status-message ${status.includes('❌') ? 'error' : 'success'}`}>
          {status}
        </div>
      )}

      {/* Информация о импортированных данных */}
      {importedData && (
        <div className="import-info">
          <h3>📊 Информация об импорте:</h3>
          <p>Всего импортировано: <strong>{importedData.stats.total}</strong> технологий</p>
          {importedData.meta.exportedAt && (
            <p>Дата экспорта: <strong>{new Date(importedData.meta.exportedAt).toLocaleString()}</strong></p>
          )}
          <div className="categories-stats">
            <h4>Распределение по категориям:</h4>
            <div className="categories-list">
              {Object.entries(importedData.stats.categories).map(([category, count]) => (
                <span key={category} className="category-stat">
                  {category}: {count}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Кнопки управления */}
      <div className="controls">
        <button 
          onClick={exportToJSON} 
          disabled={technologies.length === 0}
          className="control-btn export-btn"
        >
          📤 Экспорт в JSON
        </button>

        <label className="file-input-label">
          <input
            type="file"
            accept=".json"
            onChange={importFromJSON}
            style={{ display: 'none' }}
          />
          <span className="control-btn import-btn">
            📥 Импорт из JSON
          </span>
        </label>

        <button 
          onClick={saveToLocalStorage} 
          disabled={technologies.length === 0}
          className="control-btn save-btn"
        >
          💾 Сохранить в localStorage
        </button>

        <button 
          onClick={loadFromLocalStorage}
          className="control-btn load-btn"
        >
          📂 Загрузить из localStorage
        </button>

        <button 
          onClick={createSampleData}
          className="control-btn sample-btn"
        >
          🎯 Пример данных
        </button>

        <button 
          onClick={clearAllData}
          disabled={technologies.length === 0}
          className="control-btn clear-btn"
        >
          🗑️ Очистить всё
        </button>
      </div>

      {/* Область drag-and-drop */}
      <div
        className={`drop-zone ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="drop-content">
          <div className="drop-icon">📁</div>
          <p>Перетащите JSON-файл сюда</p>
          <p className="drop-hint">или нажмите для выбора файла</p>
          <input
            type="file"
            accept=".json"
            onChange={importFromJSON}
            className="drop-input"
          />
        </div>
      </div>

      {/* Список импортированных технологий */}
      {technologies.length > 0 ? (
        <div className="technologies-list">
          <div className="list-header">
            <h2>📋 Импортированные технологии ({technologies.length})</h2>
            <button 
              onClick={() => setTechnologies([])}
              className="clear-list-btn"
            >
              Очистить список
            </button>
          </div>
          
          <div className="technologies-grid">
            {technologies.map((tech, index) => (
              <div key={index} className="technology-item">
                <div className="tech-header">
                  <h3>{tech.title}</h3>
                  <span className={`status-badge status-${tech.status || 'not-started'}`}>
                    {tech.status === 'completed' ? '✅' : 
                     tech.status === 'in-progress' ? '🔄' : '⏳'}
                  </span>
                </div>
                <p className="tech-category">
                  Категория: <strong>{tech.category}</strong>
                </p>
                <p className="tech-description">
                  {tech.description || 'Описание отсутствует'}
                </p>
                {tech.notes && (
                  <p className="tech-notes">
                    <em>📝 {tech.notes}</em>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>Нет данных</h3>
          <p>Импортируйте данные или создайте примеры</p>
          <button onClick={createSampleData} className="create-sample-btn">
            Создать пример данных
          </button>
        </div>
      )}

      {/* Инструкция */}
      <div className="instructions">
        <h3>📖 Инструкция:</h3>
        <ol>
          <li>Используйте кнопки выше для управления данными</li>
          <li>Перетащите JSON-файл в выделенную область для импорта</li>
          <li>Экспортированные файлы можно использовать для бекапа</li>
          <li>Данные автоматически сохраняются в localStorage</li>
        </ol>
      </div>
    </div>
  )
}

export default DataImportExport