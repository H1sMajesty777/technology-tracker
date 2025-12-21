import { useState, useEffect } from 'react'
import './UserList.css'

function UserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`)
      }
      
      const userData = await response.json()
      setUsers(userData)
    } catch (err) {
      setError(err.message)
      console.error('Ошибка при загрузке пользователей:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [retryCount])

  const handleRetry = () => {
    setRetryCount(prev => prev + 1)
  }

  if (loading) {
    return (
      <div className="user-list loading">
        <div className="spinner"></div>
        <p>Загрузка пользователей...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="user-list error">
        <h2>Произошла ошибка</h2>
        <p>{error}</p>
        <button onClick={handleRetry} className="retry-button">
          Попробовать снова
        </button>
      </div>
    )
  }

  return (
    <div className="user-list">
      <h2>👥 Список пользователей ({users.length})</h2>
      
      <div className="users-grid">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <div className="user-header">
              <h3>{user.name}</h3>
              <span className="username">@{user.username}</span>
            </div>
            
            <div className="user-info">
              <p>
                <span className="label">📧 Email:</span>
                <a href={`mailto:${user.email}`}>{user.email}</a>
              </p>
              <p>
                <span className="label">📱 Телефон:</span>
                {user.phone}
              </p>
              <p>
                <span className="label">🏙️ Город:</span>
                {user.address.city}
              </p>
              <p>
                <span className="label">🏢 Компания:</span>
                {user.company.name}
              </p>
              <p>
                <span className="label">🌐 Сайт:</span>
                <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">
                  {user.website}
                </a>
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="list-info">
        <p>Всего пользователей: <strong>{users.length}</strong></p>
        <button onClick={handleRetry} className="refresh-button">
          Обновить список
        </button>
      </div>
    </div>
  )
}

export default UserList