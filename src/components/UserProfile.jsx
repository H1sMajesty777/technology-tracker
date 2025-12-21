import { useState, useEffect } from 'react'
import './UserProfile.css'

function UserProfile() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('profile')
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({})

  // Загрузка данных пользователя
  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true)
        setError(null)

        // Имитация задержки для демонстрации загрузки
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Используем статические данные вместо API для надежности
        const userData = {
          id: 1,
          name: 'Иван Петров',
          username: 'ivan_dev',
          email: 'ivan.petrov@example.com',
          phone: '+7 (999) 123-45-67',
          website: 'ivan-dev.ru',
          address: {
            street: 'ул. Программистов',
            suite: 'Квартира 42',
            city: 'Москва',
            zipcode: '123456',
            geo: {
              lat: '55.7558',
              lng: '37.6173'
            }
          },
          company: {
            name: 'Tech Innovations Inc.',
            catchPhrase: 'Инновации в каждом байте',
            bs: 'разработка программного обеспечения'
          },
          avatar: 'https://i.pravatar.cc/150?img=1',
          bio: 'Full-stack разработчик с 5-летним опытом. Специализируюсь на React, Node.js и облачных технологиях.',
          skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Docker', 'AWS'],
          joinDate: '2020-03-15',
          lastActive: new Date().toISOString(),
          projects: 24,
          followers: 342,
          following: 156
        }

        setUser(userData)
        setEditForm({ ...userData })
      } catch (err) {
        setError('Не удалось загрузить данные пользователя')
        console.error('Ошибка при загрузке профиля:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [])

  // Обработчик изменения формы редактирования
  const handleEditChange = (e) => {
    const { name, value } = e.target
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Сохранение изменений
  const handleSave = () => {
    setUser(editForm)
    setIsEditing(false)
  }

  // Отмена редактирования
  const handleCancel = () => {
    setEditForm(user)
    setIsEditing(false)
  }

  // Обновление статуса онлайн
  const updateLastActive = () => {
    setUser(prev => ({
      ...prev,
      lastActive: new Date().toISOString()
    }))
  }

  // Добавление навыка
  const addSkill = (skill) => {
    if (skill.trim() && !user.skills.includes(skill.trim())) {
      setUser(prev => ({
        ...prev,
        skills: [...prev.skills, skill.trim()]
      }))
    }
  }

  // Удаление навыка
  const removeSkill = (skillToRemove) => {
    setUser(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }))
  }

  if (loading) {
    return (
      <div className="user-profile loading">
        <div className="skeleton-loader">
          <div className="skeleton-avatar"></div>
          <div className="skeleton-name"></div>
          <div className="skeleton-bio"></div>
          <div className="skeleton-stats">
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
        <p>Загрузка профиля...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="user-profile error">
        <div className="error-icon">❌</div>
        <h2>Ошибка загрузки</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="retry-button">
          🔄 Попробовать снова
        </button>
      </div>
    )
  }

  return (
    <div className="user-profile">
      {/* Заголовок профиля */}
      <div className="profile-header">
        <div className="avatar-section">
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="profile-avatar"
            onError={(e) => {
              e.target.onerror = null
              e.target.src = 'https://via.placeholder.com/150'
            }}
          />
          {isEditing ? (
            <button className="avatar-edit-btn" onClick={() => alert('Загрузка нового аватара')}>
              📷
            </button>
          ) : null}
        </div>
        
        <div className="profile-info">
          {isEditing ? (
            <input
              type="text"
              name="name"
              value={editForm.name}
              onChange={handleEditChange}
              className="edit-input"
              placeholder="Имя пользователя"
            />
          ) : (
            <h1>{user.name}</h1>
          )}
          
          <div className="username">@{user.username}</div>
          
          {isEditing ? (
            <textarea
              name="bio"
              value={editForm.bio}
              onChange={handleEditChange}
              className="edit-textarea"
              placeholder="Расскажите о себе..."
              rows="3"
            />
          ) : (
            <p className="bio">{user.bio}</p>
          )}
          
          <div className="profile-stats">
            <div className="stat-item">
              <div className="stat-number">{user.projects}</div>
              <div className="stat-label">Проекты</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{user.followers}</div>
              <div className="stat-label">Подписчики</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{user.following}</div>
              <div className="stat-label">Подписки</div>
            </div>
          </div>
        </div>
        
        <div className="profile-actions">
          {isEditing ? (
            <div className="edit-actions">
              <button onClick={handleSave} className="btn btn-save">💾 Сохранить</button>
              <button onClick={handleCancel} className="btn btn-cancel">❌ Отмена</button>
            </div>
          ) : (
            <>
              <button 
                onClick={() => setIsEditing(true)} 
                className="btn btn-edit"
              >
                ✏️ Редактировать
              </button>
              <button 
                onClick={updateLastActive}
                className="btn btn-active"
              >
                🔄 Обновить активность
              </button>
            </>
          )}
        </div>
      </div>

      {/* Вкладки */}
      <div className="profile-tabs">
        <button 
          className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          👤 Профиль
        </button>
        <button 
          className={`tab ${activeTab === 'skills' ? 'active' : ''}`}
          onClick={() => setActiveTab('skills')}
        >
          🛠️ Навыки
        </button>
        <button 
          className={`tab ${activeTab === 'contact' ? 'active' : ''}`}
          onClick={() => setActiveTab('contact')}
        >
          📞 Контакты
        </button>
        <button 
          className={`tab ${activeTab === 'company' ? 'active' : ''}`}
          onClick={() => setActiveTab('company')}
        >
          🏢 Компания
        </button>
      </div>

      {/* Контент вкладок */}
      <div className="tab-content">
        {activeTab === 'profile' && (
          <div className="profile-content">
            <div className="info-grid">
              <div className="info-card">
                <h3>📅 Дата регистрации</h3>
                <p>{new Date(user.joinDate).toLocaleDateString('ru-RU')}</p>
              </div>
              <div className="info-card">
                <h3>🕒 Последняя активность</h3>
                <p>{new Date(user.lastActive).toLocaleString('ru-RU')}</p>
              </div>
              <div className="info-card">
                <h3>🌐 Веб-сайт</h3>
                <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">
                  {user.website}
                </a>
              </div>
              <div className="info-card">
                <h3>📍 Местоположение</h3>
                <p>
                  {user.address.city}, {user.address.street}
                  <br />
                  Координаты: {user.address.geo.lat}, {user.address.geo.lng}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="skills-content">
            <h3>🛠️ Технические навыки</h3>
            <div className="skills-list">
              {user.skills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <span className="skill-name">{skill}</span>
                  {isEditing && (
                    <button 
                      onClick={() => removeSkill(skill)}
                      className="skill-remove"
                      title="Удалить навык"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            {isEditing && (
              <div className="add-skill">
                <input
                  type="text"
                  id="newSkill"
                  placeholder="Добавить новый навык..."
                  className="skill-input"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addSkill(e.target.value)
                      e.target.value = ''
                    }
                  }}
                />
                <button 
                  onClick={() => {
                    const input = document.getElementById('newSkill')
                    addSkill(input.value)
                    input.value = ''
                  }}
                  className="btn-add-skill"
                >
                  ➕ Добавить
                </button>
              </div>
            )}
            
            <div className="skills-stats">
              <p>Всего навыков: <strong>{user.skills.length}</strong></p>
              <p>Основные: <strong>{user.skills.slice(0, 3).join(', ')}</strong></p>
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div>
                  <h4>Email</h4>
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={editForm.email}
                      onChange={handleEditChange}
                      className="edit-input"
                    />
                  ) : (
                    <a href={`mailto:${user.email}`}>{user.email}</a>
                  )}
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <div>
                  <h4>Телефон</h4>
                  {isEditing ? (
                    <input
                      type="tel"
                      name="phone"
                      value={editForm.phone}
                      onChange={handleEditChange}
                      className="edit-input"
                    />
                  ) : (
                    <a href={`tel:${user.phone}`}>{user.phone}</a>
                  )}
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">🏠</span>
                <div>
                  <h4>Адрес</h4>
                  {isEditing ? (
                    <>
                      <input
                        type="text"
                        name="address.street"
                        value={editForm.address.street}
                        onChange={handleEditChange}
                        className="edit-input"
                        placeholder="Улица"
                      />
                      <input
                        type="text"
                        name="address.city"
                        value={editForm.address.city}
                        onChange={handleEditChange}
                        className="edit-input"
                        placeholder="Город"
                      />
                    </>
                  ) : (
                    <p>{user.address.street}, {user.address.city}</p>
                  )}
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">🌐</span>
                <div>
                  <h4>Социальные сети</h4>
                  <div className="social-links">
                    <a href="#" className="social-link">💼 LinkedIn</a>
                    <a href="#" className="social-link">🐙 GitHub</a>
                    <a href="#" className="social-link">🐦 Twitter</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'company' && (
          <div className="company-content">
            <div className="company-card">
              <h3>{user.company.name}</h3>
              <p className="company-catchphrase">"{user.company.catchPhrase}"</p>
              
              <div className="company-info">
                <p><strong>Сфера деятельности:</strong> {user.company.bs}</p>
                <p><strong>Расположение:</strong> {user.address.city}</p>
                <p><strong>Дата основания:</strong> 2018 год</p>
                <p><strong>Количество сотрудников:</strong> 50+</p>
              </div>
              
              <div className="company-departments">
                <h4>Отделы:</h4>
                <div className="departments-list">
                  <span className="department-tag">Разработка</span>
                  <span className="department-tag">Дизайн</span>
                  <span className="department-tag">Маркетинг</span>
                  <span className="department-tag">Поддержка</span>
                </div>
              </div>
              
              <button className="btn-company-site">
                🏢 Посетить сайт компании
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Дополнительная информация */}
      <div className="additional-info">
        <div className="user-id">
          <strong>ID пользователя:</strong> {user.id}
        </div>
        <div className="user-status">
          <span className="status-indicator online"></span>
          <span>В сети</span>
        </div>
        <div className="user-actions">
          <button className="action-btn" title="Поделиться профилем">🔗</button>
          <button className="action-btn" title="Добавить в закладки">⭐</button>
          <button className="action-btn" title="Пожаловаться">⚠️</button>
        </div>
      </div>
    </div>
  )
}

export default UserProfile