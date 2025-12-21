import { useState, useEffect } from 'react'
import './TechnologyForm.css'

function TechnologyForm({ onSave, onCancel, initialData = {} }) {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    category: initialData.category || 'frontend',
    difficulty: initialData.difficulty || 'beginner',
    deadline: initialData.deadline || '',
    resources: initialData.resources || ['']
  })

  const [errors, setErrors] = useState({})
  const [isFormValid, setIsFormValid] = useState(false)

  const validateForm = () => {
    const newErrors = {}

    // Валидация названия
    if (!formData.title.trim()) {
      newErrors.title = 'Название технологии обязательно'
    } else if (formData.title.trim().length < 2) {
      newErrors.title = 'Название должно содержать минимум 2 символа'
    } else if (formData.title.trim().length > 50) {
      newErrors.title = 'Название не должно превышать 50 символов'
    }

    // Валидация описания
    if (!formData.description.trim()) {
      newErrors.description = 'Описание технологии обязательно'
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Описание должно содержать минимум 10 символов'
    }

    // Валидация дедлайна
    if (formData.deadline) {
      const deadlineDate = new Date(formData.deadline)
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      if (deadlineDate < today) {
        newErrors.deadline = 'Дедлайн не может быть в прошлом'
      }
    }

    // Валидация URL-адресов ресурсов
    formData.resources.forEach((resource, index) => {
      if (resource && !isValidUrl(resource)) {
        newErrors[`resource_${index}`] = 'Введите корректный URL'
      }
    })

    setErrors(newErrors)
    setIsFormValid(Object.keys(newErrors).length === 0)
  }

  const isValidUrl = (string) => {
    try {
      new URL(string)
      return true
    } catch (_) {
      return false
    }
  }

  useEffect(() => {
    validateForm()
  }, [formData])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleResourceChange = (index, value) => {
    const newResources = [...formData.resources]
    newResources[index] = value
    setFormData(prev => ({
      ...prev,
      resources: newResources
    }))
  }

  const addResourceField = () => {
    setFormData(prev => ({
      ...prev,
      resources: [...prev.resources, '']
    }))
  }

  const removeResourceField = (index) => {
    if (formData.resources.length > 1) {
      const newResources = formData.resources.filter((_, i) => i !== index)
      setFormData(prev => ({
        ...prev,
        resources: newResources
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (isFormValid) {
      // Очищаем пустые ресурсы перед сохранением
      const cleanedData = {
        ...formData,
        resources: formData.resources.filter(resource => resource.trim() !== ''),
        id: initialData.id || Date.now()
      }

      onSave(cleanedData)
    }
  }

  const categories = [
    { value: 'frontend', label: 'Frontend' },
    { value: 'backend', label: 'Backend' },
    { value: 'database', label: 'База данных' },
    { value: 'devops', label: 'DevOps' },
    { value: 'mobile', label: 'Мобильная разработка' },
    { value: 'language', label: 'Язык программирования' },
    { value: 'ui-library', label: 'UI библиотека' },
    { value: 'tool', label: 'Инструмент' },
    { value: 'other', label: 'Другое' }
  ]

  const difficulties = [
    { value: 'beginner', label: 'Начальный' },
    { value: 'intermediate', label: 'Средний' },
    { value: 'advanced', label: 'Продвинутый' },
    { value: 'expert', label: 'Эксперт' }
  ]

  return (
    <form onSubmit={handleSubmit} className="technology-form" noValidate>
      <h2>{initialData.title ? '✏️ Редактирование технологии' : '➕ Добавление новой технологии'}</h2>

      {/* Поле названия */}
      <div className="form-group">
        <label htmlFor="title" className="required">
          Название технологии
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          className={errors.title ? 'error' : ''}
          placeholder="Например: React, Node.js, TypeScript"
          aria-describedby={errors.title ? 'title-error' : undefined}
          required
          maxLength={50}
        />
        <div className="input-info">
          <span className="char-count">{formData.title.length}/50</span>
          {errors.title && (
            <span id="title-error" className="error-message" role="alert">
              {errors.title}
            </span>
          )}
        </div>
      </div>

      {/* Поле описания */}
      <div className="form-group">
        <label htmlFor="description" className="required">
          Описание
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          className={errors.description ? 'error' : ''}
          placeholder="Опишите, что это за технология, зачем её изучать, какие задачи решает..."
          aria-describedby={errors.description ? 'description-error' : undefined}
          required
          maxLength={500}
        />
        <div className="input-info">
          <span className="char-count">{formData.description.length}/500</span>
          {errors.description && (
            <span id="description-error" className="error-message" role="alert">
              {errors.description}
            </span>
          )}
        </div>
      </div>

      <div className="form-row">
        {/* Выбор категории */}
        <div className="form-group">
          <label htmlFor="category">Категория</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="select-input"
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Выбор сложности */}
        <div className="form-group">
          <label htmlFor="difficulty">Сложность</label>
          <select
            id="difficulty"
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            className="select-input"
          >
            {difficulties.map(diff => (
              <option key={diff.value} value={diff.value}>
                {diff.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Дедлайн */}
      <div className="form-group">
        <label htmlFor="deadline">Дедлайн (необязательно)</label>
        <div className="date-input-container">
          <input
            id="deadline"
            name="deadline"
            type="date"
            value={formData.deadline}
            onChange={handleChange}
            className={errors.deadline ? 'error' : ''}
            aria-describedby={errors.deadline ? 'deadline-error' : undefined}
            min={new Date().toISOString().split('T')[0]}
          />
          {formData.deadline && (
            <button
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, deadline: '' }))}
              className="clear-date-btn"
              aria-label="Очистить дату"
            >
              ✕
            </button>
          )}
        </div>
        {errors.deadline && (
          <span id="deadline-error" className="error-message" role="alert">
            {errors.deadline}
          </span>
        )}
        {formData.deadline && (
          <div className="date-info">
            📅 Осталось дней: {calculateDaysLeft(formData.deadline)}
          </div>
        )}
      </div>

      {/* Список ресурсов для изучения */}
      <div className="form-group">
        <label>Ресурсы для изучения</label>
        <p className="form-hint">Добавьте ссылки на документацию, курсы, статьи</p>
        
        {formData.resources.map((resource, index) => (
          <div key={index} className="resource-field">
            <div className="resource-input-container">
              <input
                type="url"
                value={resource}
                onChange={(e) => handleResourceChange(index, e.target.value)}
                placeholder="https://example.com"
                className={errors[`resource_${index}`] ? 'error' : ''}
                aria-describedby={errors[`resource_${index}`] ? `resource-${index}-error` : undefined}
              />
              {formData.resources.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeResourceField(index)}
                  className="btn-remove"
                  aria-label={`Удалить ресурс ${index + 1}`}
                >
                  🗑️
                </button>
              )}
            </div>
            {errors[`resource_${index}`] && (
              <span id={`resource-${index}-error`} className="error-message" role="alert">
                {errors[`resource_${index}`]}
              </span>
            )}
          </div>
        ))}
        
        <button
          type="button"
          onClick={addResourceField}
          className="btn-add-resource"
        >
          ➕ Добавить ресурс
        </button>
      </div>

      {/* Кнопки действий */}
      <div className="form-actions">
        <button
          type="submit"
          className="btn-primary"
          disabled={!isFormValid}
        >
          {isFormValid ? '💾 Сохранить' : '⚠️ Заполните все поля'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary"
        >
          ❌ Отмена
        </button>
      </div>

      {/* Статус валидации */}
      <div className="validation-status">
        {isFormValid ? (
          <div className="status-valid">✅ Форма готова к сохранению</div>
        ) : (
          <div className="status-invalid">⚠️ Заполните все обязательные поля правильно</div>
        )}
      </div>
    </form>
  )
}

function calculateDaysLeft(deadline) {
  const today = new Date()
  const deadlineDate = new Date(deadline)
  const diffTime = deadlineDate - today
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays > 0 ? diffDays : 0
}

export default TechnologyForm