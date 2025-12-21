import { useState, useEffect } from 'react'
import './ContactForm.css'

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [charCount, setCharCount] = useState(0)
  const maxMessageLength = 1000

  const subjects = [
    { value: '', label: 'Выберите тему' },
    { value: 'general', label: 'Общий вопрос' },
    { value: 'technical', label: 'Техническая поддержка' },
    { value: 'feedback', label: 'Обратная связь' },
    { value: 'bug', label: 'Сообщение об ошибке' },
    { value: 'feature', label: 'Предложение по улучшению' },
    { value: 'other', label: 'Другое' }
  ]

  useEffect(() => {
    setCharCount(formData.message.length)
  }, [formData.message])

  const validateForm = () => {
    const newErrors = {}

    // Валидация имени
    if (!formData.name.trim()) {
      newErrors.name = 'Имя обязательно для заполнения'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Имя должно содержать минимум 2 символа'
    } else if (!/^[a-zA-Zа-яА-ЯёЁ\s-]+$/.test(formData.name)) {
      newErrors.name = 'Имя может содержать только буквы, пробелы и дефисы'
    }

    // Валидация email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email) {
      newErrors.email = 'Email обязателен для заполнения'
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Введите корректный email адрес'
    }

    // Валидация телефона (необязательное поле)
    if (formData.phone && !/^[\d\s+()-]+$/.test(formData.phone)) {
      newErrors.phone = 'Некорректный формат телефона'
    }

    // Валидация темы
    if (!formData.subject) {
      newErrors.subject = 'Выберите тему сообщения'
    }

    // Валидация сообщения
    if (!formData.message.trim()) {
      newErrors.message = 'Сообщение обязательно для заполнения'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Сообщение должно содержать минимум 10 символов'
    } else if (formData.message.length > maxMessageLength) {
      newErrors.message = `Сообщение не должно превышать ${maxMessageLength} символов`
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    
    // Форматирование телефона
    let formattedValue = value
    if (name === 'phone') {
      formattedValue = formatPhoneNumber(value)
    }

    setFormData(prev => ({
      ...prev,
      [name]: formattedValue
    }))

    // Валидация в реальном времени
    if (errors[name]) {
      const newErrors = { ...errors }
      delete newErrors[name]
      setErrors(newErrors)
    }
  }

  const formatPhoneNumber = (value) => {
    // Удаляем все символы, кроме цифр
    const cleaned = value.replace(/\D/g, '')
    
    // Форматируем номер
    if (cleaned.length === 0) return ''
    if (cleaned.length <= 3) return `+7 (${cleaned}`
    if (cleaned.length <= 6) return `+7 (${cleaned.slice(0,3)}) ${cleaned.slice(3)}`
    if (cleaned.length <= 8) return `+7 (${cleaned.slice(0,3)}) ${cleaned.slice(3,6)}-${cleaned.slice(6)}`
    return `+7 (${cleaned.slice(0,3)}) ${cleaned.slice(3,6)}-${cleaned.slice(6,8)}-${cleaned.slice(8,10)}`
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

        // Сброс формы через 3 секунды
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: ''
          })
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
    if (window.confirm('Вы уверены, что хотите очистить форму?')) {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      })
      setErrors({})
    }
  }

  const getCharacterCountColor = () => {
    const percentage = (charCount / maxMessageLength) * 100
    if (percentage < 70) return '#10ac84'
    if (percentage < 90) return '#ff9f43'
    return '#ff6b6b'
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form" noValidate>
      <h2>📨 Форма обратной связи</h2>

      {submitSuccess && (
        <div className="success-message">
          <div className="success-icon">✅</div>
          <div>
            <h3>Спасибо за обращение!</h3>
            <p>Ваше сообщение успешно отправлено. Мы ответим вам в ближайшее время.</p>
          </div>
        </div>
      )}

      <div className="form-grid">
        {/* Имя */}
        <div className="form-group">
          <label htmlFor="name" className="required">Имя</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
            placeholder="Введите ваше имя"
            maxLength={50}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email" className="required">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
            placeholder="example@mail.com"
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        {/* Телефон */}
        <div className="form-group">
          <label htmlFor="phone">Телефон</label>
          <input
            id="phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? 'error' : ''}
            placeholder="+7 (999) 999-99-99"
          />
          {errors.phone && <span className="error-message">{errors.phone}</span>}
          <div className="field-hint">Необязательное поле</div>
        </div>

        {/* Тема */}
        <div className="form-group">
          <label htmlFor="subject" className="required">Тема сообщения</label>
          <select
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className={errors.subject ? 'error' : ''}
          >
            {subjects.map((option, index) => (
              <option key={index} value={option.value} disabled={option.value === ''}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.subject && <span className="error-message">{errors.subject}</span>}
        </div>
      </div>

      {/* Сообщение */}
      <div className="form-group">
        <label htmlFor="message" className="required">Сообщение</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="6"
          className={errors.message ? 'error' : ''}
          placeholder="Опишите вашу проблему или вопрос подробно..."
          maxLength={maxMessageLength}
        />
        <div className="message-info">
          <div className="char-counter" style={{ color: getCharacterCountColor() }}>
            {charCount}/{maxMessageLength}
          </div>
          {errors.message && <span className="error-message">{errors.message}</span>}
        </div>
      </div>

      {/* Дополнительные опции */}
      <div className="form-options">
        <label className="checkbox-label">
          <input type="checkbox" defaultChecked />
          <span>Получать копию письма на email</span>
        </label>
        <label className="checkbox-label">
          <input type="checkbox" />
          <span>Согласен на обработку персональных данных</span>
        </label>
      </div>

      {/* Кнопки */}
      <div className="form-actions">
        <button
          type="submit"
          disabled={isSubmitting}
          className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
        >
          {isSubmitting ? (
            <>
              <span className="spinner"></span>
              Отправка...
            </>
          ) : (
            '📨 Отправить сообщение'
          )}
        </button>
        
        <button
          type="button"
          onClick={handleReset}
          className="reset-btn"
        >
          🗑️ Очистить форму
        </button>
      </div>

      {/* Статус валидации */}
      <div className="validation-info">
        <p>
          <span className="required-marker">*</span> — обязательные поля
        </p>
        <p className={`validation-status ${Object.keys(errors).length === 0 ? 'valid' : 'invalid'}`}>
          {Object.keys(errors).length === 0 
            ? '✅ Все поля заполнены корректно' 
            : `⚠️ ${Object.keys(errors).length} ошибок в форме`}
        </p>
      </div>
    </form>
  )
}

export default ContactForm