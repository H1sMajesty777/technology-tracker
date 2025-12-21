import { useState, useEffect } from 'react'
import './PostList.css'

function PostList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('id')
  const [selectedUser, setSelectedUser] = useState('all')
  const [users, setUsers] = useState([])
  const postsPerPage = 10

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        
        if (!response.ok) {
          throw new Error(`Ошибка HTTP: ${response.status}`)
        }
        
        const postsData = await response.json()
        setPosts(postsData)
        
        // Получаем уникальных пользователей
        const uniqueUserIds = [...new Set(postsData.map(post => post.userId))]
        setUsers(uniqueUserIds)
      } catch (err) {
        setError(err.message)
        console.error('Ошибка при загрузке постов:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  const fetchUserData = async (userId) => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      if (!response.ok) {
        throw new Error(`Ошибка загрузки пользователя ${userId}`)
      }
      return await response.json()
    } catch (err) {
      console.error('Ошибка загрузки пользователя:', err)
      return { name: 'Неизвестный пользователь' }
    }
  }

  const handleRetry = () => {
    window.location.reload()
  }

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.body.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesUser = selectedUser === 'all' || post.userId === parseInt(selectedUser)
    return matchesSearch && matchesUser
  })

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title)
    } else if (sortBy === 'userId') {
      return a.userId - b.userId
    }
    return a.id - b.id
  })

  const totalPages = Math.ceil(sortedPosts.length / postsPerPage)
  const startIndex = (page - 1) * postsPerPage
  const paginatedPosts = sortedPosts.slice(startIndex, startIndex + postsPerPage)

  const handlePageChange = (newPage) => {
    setPage(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSortChange = (e) => {
    setSortBy(e.target.value)
    setPage(1)
  }

  const handleUserFilterChange = (e) => {
    setSelectedUser(e.target.value)
    setPage(1)
  }

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
    setPage(1)
  }

  if (loading) {
    return (
      <div className="post-list loading">
        <div className="spinner"></div>
        <p>Загрузка постов...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="post-list error">
        <h2>Ошибка при загрузке постов</h2>
        <p>{error}</p>
        <button onClick={handleRetry} className="retry-button">
          Попробовать снова
        </button>
      </div>
    )
  }

  return (
    <div className="post-list">
      <div className="post-list-header">
        <h2>📝 Список постов ({filteredPosts.length})</h2>
        <div className="controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Поиск по заголовку или тексту..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="search-input"
            />
            {searchTerm && (
              <button 
                className="clear-search" 
                onClick={() => setSearchTerm('')}
                aria-label="Очистить поиск"
              >
                ✕
              </button>
            )}
          </div>
          
          <div className="filter-controls">
            <select value={selectedUser} onChange={handleUserFilterChange}>
              <option value="all">Все пользователи</option>
              {users.map(userId => (
                <option key={userId} value={userId}>
                  Пользователь {userId}
                </option>
              ))}
            </select>
            
            <select value={sortBy} onChange={handleSortChange}>
              <option value="id">По ID</option>
              <option value="title">По заголовку</option>
              <option value="userId">По пользователю</option>
            </select>
          </div>
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="no-posts">
          <p>😕 Посты не найдены</p>
          <p>Попробуйте изменить параметры поиска</p>
        </div>
      ) : (
        <>
          <div className="posts-container">
            {paginatedPosts.map(post => (
              <article key={post.id} className="post-card">
                <div className="post-header">
                  <h3>
                    <span className="post-id">#{post.id}</span>
                    {post.title}
                  </h3>
                  <span className="user-badge">
                    👤 Пользователь {post.userId}
                  </span>
                </div>
                
                <div className="post-body">
                  <p>{post.body}</p>
                </div>
                
                <div className="post-footer">
                  <button 
                    className="view-comments-btn"
                    onClick={() => window.open(`https://jsonplaceholder.typicode.com/posts/${post.id}/comments`, '_blank')}
                  >
                    💬 Комментарии
                  </button>
                  <div className="post-actions">
                    <button 
                      className="action-btn"
                      onClick={() => alert(`Просмотр поста #${post.id}`)}
                    >
                      👁️ Просмотр
                    </button>
                    <button 
                      className="action-btn"
                      onClick={() => alert(`Редактирование поста #${post.id}`)}
                    >
                      ✏️ Редактировать
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button 
                className="pagination-btn"
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
              >
                ◀ Назад
              </button>
              
              <div className="page-numbers">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum
                  if (totalPages <= 5) {
                    pageNum = i + 1
                  } else if (page <= 3) {
                    pageNum = i + 1
                  } else if (page >= totalPages - 2) {
                    pageNum = totalPages - 4 + i
                  } else {
                    pageNum = page - 2 + i
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      className={`page-btn ${page === pageNum ? 'active' : ''}`}
                      onClick={() => handlePageChange(pageNum)}
                    >
                      {pageNum}
                    </button>
                  )
                })}
                
                {totalPages > 5 && page < totalPages - 2 && (
                  <>
                    <span className="ellipsis">...</span>
                    <button
                      className="page-btn"
                      onClick={() => handlePageChange(totalPages)}
                    >
                      {totalPages}
                    </button>
                  </>
                )}
              </div>
              
              <button 
                className="pagination-btn"
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
              >
                Вперед ▶
              </button>
            </div>
          )}
          
          <div className="list-info">
            <p>
              Показано {startIndex + 1}-{Math.min(startIndex + postsPerPage, filteredPosts.length)} из {filteredPosts.length} постов
            </p>
            <select 
              value={postsPerPage} 
              onChange={(e) => {
                setPostsPerPage(parseInt(e.target.value))
                setPage(1)
              }}
              className="page-size-select"
            >
              <option value="5">5 на странице</option>
              <option value="10">10 на странице</option>
              <option value="20">20 на странице</option>
              <option value="50">50 на странице</option>
            </select>
          </div>
        </>
      )}
    </div>
  )
}

export default PostList