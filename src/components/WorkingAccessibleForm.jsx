import { useState } from 'react'
import './WorkingAccessibleForm.css'

function WorkingAccessibleForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    message: false
  })

  const validateField = (name, value) => {
    const newErrors = { ...errors }

    switch (name) {
      case 'name':
        if (!value.trim()) {
          newErrors.name = 'Имя обязательно для заполнения'
        } else if (value.trim().length < 2) {
          newErrors.name = 'Имя должно содержать минимум 2 символа'
        } else if (value.trim().length > 50) {
          newErrors.name = 'Имя не должно превышать 50 символов'
        } else {
          delete newErrors.name
        }
        break

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!value) {
          newErrors.email = 'Email обязателен для заполнения'
        } else if (!emailRegex.test(value)) {
          newErrors.email = 'Введите корректный email адрес'
        } else {
          delete newErrors.email
        }
        break

      case 'message':
        if (!value.trim()) {
          newErrors.message = 'Сообщение обязательно для заполнения'
        } else if (value.trim().length < 10) {
          newErrors.message = 'Сообщение должно содержать минимум 10 символов'
        } else if (value.trim().length > 1000) {
          newErrors.message = 'Сообщение не должно превышать 1000 символов'
        } else {
          delete newErrors.message
        }
        break
    }

    setErrors(newErrors)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // Валидация в реальном времени для поля, которое было изменено
    if (touched[name]) {
      validateField(name, value)
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched(prev => ({
      ...prev,
      [name]: true
    }))
    validateField(name, formData[name])
  }

  const validateForm = () => {
    // Помечаем все поля как "тронутые" при попытке отправки
    const newTouched = { name: true, email: true, message: true }
    setTouched(newTouched)

    // Валидируем все поля
    validateField('name', formData.name)
    validateField('email', formData.email)
    validateField('message', formData.message)

    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (validateForm()) {
      setIsSubmitting(true)

      // Имитация отправки на сервер
      try {
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        setSubmitSuccess(true)
        console.log('Данные формы:', formData)

        // Очистка формы через 3 секунды
        setTimeout(() => {
          setFormData({ name: '', email: '', message: '' })
          setTouched({ name: false, email: false, message: false })
          setSubmitSuccess(false)
        }, 3000)

      } catch (error) {
        console.error('Ошибка отправки:', error)
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' })
    setErrors({})
    setTouched({ name: false, email: false, message: false })
    setSubmitSuccess(false)
  }

  const getFieldStatus = (fieldName) => {
    if (!touched[fieldName]) return 'pristine'
    if (errors[fieldName]) return 'error'
    if (formData[fieldName]) return 'success'
    return 'pristine'
  }

  return (
    <div className="accessible-form-container">
      <h1 id="form-title">👥 Контактная форма</h1>

      {/* Область для скринридера - объявляет статус отправки */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {isSubmitting && 'Отправка формы...'}
        {submitSuccess && 'Форма успешно отправлена!'}
        {Object.keys(errors).length > 0 && 'В форме есть ошибки'}
      </div>

      {/* Визуальное сообщение об успехе */}
      {submitSuccess && (
        <div 
          className="success-message" 
          role="alert"
          aria-live="assertive"
        >
          <div className="success-icon">✅</div>
          <div>
            <h3>Спасибо!</h3>
            <p>Ваше сообщение успешно отправлено.</p>
            <p>Мы ответим вам в течение 24 часов.</p>
          </div>
        </div>
      )}

      <form 
        onSubmit={handleSubmit} 
        noValidate
        aria-labelledby="form-title"
      >
        {/* Поле имени */}
        <div className="form-field">
          <label htmlFor="contact-name">
            Ваше имя <span className="required-star" aria-label="обязательное поле">*</span>
          </label>
          <div className={`input-wrapper ${getFieldStatus('name')}`}>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error name-hint' : 'name-hint'}
              className="form-input"
              placeholder="Иван Иванов"
              autoComplete="name"
              maxLength={50}
            />
            {getFieldStatus('name') === 'success' && (
              <span className="field-icon success">✓</span>
            )}
            {getFieldStatus('name') === 'error' && (
              <span className="field-icon error">!</span>
            )}
          </div>
          <div className="field-hints">
            <span id="name-hint" className="field-hint">
              Введите ваше полное имя
            </span>
            {errors.name && (
              <span id="name-error" className="error-text" role="alert">
                {errors.name}
              </span>
            )}
            <span className="char-count">
              {formData.name.length}/50
            </span>
          </div>
        </div>

        {/* Поле email */}
        <div className="form-field">
          <label htmlFor="contact-email">
            Email <span className="required-star" aria-label="обязательное поле">*</span>
          </label>
          <div className={`input-wrapper ${getFieldStatus('email')}`}>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error email-hint' : 'email-hint'}
              className="form-input"
              placeholder="example@mail.com"
              autoComplete="email"
            />
            {getFieldStatus('email') === 'success' && (
              <span className="field-icon success">✓</span>
            )}
            {getFieldStatus('email') === 'error' && (
              <span className="field-icon error">!</span>
            )}
          </div>
          <div className="field-hints">
            <span id="email-hint" className="field-hint">
              Мы не будем делиться вашим email с третьими лицами
            </span>
            {errors.email && (
              <span id="email-error" className="error-text" role="alert">
                {errors.email}
              </span>
            )}
          </div>
        </div>

        {/* Поле сообщения */}
        <div className="form-field">
          <label htmlFor="contact-message">
            Сообщение <span className="required-star" aria-label="обязательное поле">*</span>
          </label>
          <div className={`input-wrapper ${getFieldStatus('message')}`}>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              rows="6"
              aria-required="true"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error message-hint' : 'message-hint'}
              className="form-textarea"
              placeholder="Опишите вашу проблему или вопрос..."
              maxLength={1000}
            />
            {getFieldStatus('message') === 'success' && (
              <span className="field-icon success">✓</span>
            )}
            {getFieldStatus('message') === 'error' && (
              <span className="field-icon error">!</span>
            )}
          </div>
          <div className="field-hints">
            <span id="message-hint" className="field-hint">
              Опишите подробно ваш вопрос или проблему
            </span>
            {errors.message && (
              <span id="message-error" className="error-text" role="alert">
                {errors.message}
              </span>
            )}
            <span className="char-count">
              {formData.message.length}/1000
            </span>
          </div>
        </div>

        {/* Кнопки формы */}
        <div className="form-actions">
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="submit-button"
          >
            {isSubmitting ? (
              <>
                <span className="spinner-small"></span>
                Отправка...
              </>
            ) : (
              '📨 Отправить сообщение'
            )}
          </button>
          
          <button
            type="button"
            onClick={handleReset}
            className="reset-button"
            aria-label="Очистить форму"
          >
            🗑️ Очистить
          </button>
        </div>

        {/* Информация о доступности */}
        <div className="accessibility-info" role="note">
          <h3>♿ Информация о доступности:</h3>
          <ul>
            <li>Все поля помечены как обязательные</li>
            <li>Подсказки и сообщения об ошибках связаны с полями</li>
            <li>Поддержка навигации с клавиатуры (Tab, Shift+Tab)</li>
            <li>Сообщения об успехе/ошибке объявляются скринридерами</li>
            <li>Контрастные цвета для лучшей видимости</li>
          </ul>
        </div>
      </form>

      {/* Клавиатурные подсказки */}
      <div className="keyboard-hints">
        <p><strong>⌨️ Клавиатурные сокращения:</strong></p>
        <ul>
          <li><kbd>Tab</kbd> - Переход к следующему полю</li>
          <li><kbd>Shift</kbd> + <kbd>Tab</kbd> - Переход к предыдущему полю</li>
          <li><kbd>Enter</kbd> - Отправить форму</li>
          <li><kbd>Esc</kbd> - Очистить форму</li>
        </ul>
      </div>
    </div>
  )
}

export default WorkingAccessibleForm