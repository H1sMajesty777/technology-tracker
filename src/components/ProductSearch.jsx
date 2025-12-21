import { useState, useEffect, useRef } from 'react'
import './ProductSearch.css'

function ProductSearch() {
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchHistory, setSearchHistory] = useState([])

  const searchTimeoutRef = useRef(null)
  const abortControllerRef = useRef(null)

  const searchProducts = async (query) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    abortControllerRef.current = new AbortController()

    try {
      setLoading(true)
      setError(null)

      if (!query.trim()) {
        setProducts([])
        setLoading(false)
        return
      }

      const response = await fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=12`,
        { signal: abortControllerRef.current.signal }
      )

      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`)
      }

      const data = await response.json()
      setProducts(data.products || [])
      
      // Добавляем в историю поиска
      if (query.trim() && !searchHistory.includes(query.trim())) {
        setSearchHistory(prev => [query.trim(), ...prev.slice(0, 4)])
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message)
        console.error('Ошибка при поиске продуктов:', err)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    searchTimeoutRef.current = setTimeout(() => {
      searchProducts(value)
    }, 500)
  }

  const handleHistoryClick = (term) => {
    setSearchTerm(term)
    searchProducts(term)
  }

  const clearHistory = () => {
    setSearchHistory([])
  }

  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [])

  return (
    <div className="product-search">
      <h2>🔍 Поиск продуктов</h2>
      
      <div className="search-container">
        <div className="search-box">
          <input
            type="text"
            placeholder="Введите название продукта..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
            aria-label="Поле поиска продуктов"
          />
          {loading && (
            <div className="search-loading">
              <div className="spinner-small"></div>
            </div>
          )}
        </div>
        
        {searchHistory.length > 0 && (
          <div className="search-history">
            <div className="history-header">
              <span>История поиска:</span>
              <button 
                onClick={clearHistory} 
                className="clear-history-btn"
                aria-label="Очистить историю поиска"
              >
                Очистить
              </button>
            </div>
            <div className="history-tags">
              {searchHistory.map((term, index) => (
                <button
                  key={index}
                  className="history-tag"
                  onClick={() => handleHistoryClick(term)}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="error-message" role="alert">
          <span>⚠️</span> Ошибка: {error}
        </div>
      )}

      <div className="search-results">
        {products.length > 0 ? (
          <>
            <h3>Найдено продуктов: {products.length}</h3>
            <div className="products-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image-container">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="product-image"
                      loading="lazy"
                    />
                    {product.discountPercentage && (
                      <span className="discount-badge">
                        -{Math.round(product.discountPercentage)}%
                      </span>
                    )}
                  </div>
                  
                  <div className="product-info">
                    <h4>{product.title}</h4>
                    <div className="product-price-container">
                      <p className="product-price">${product.price}</p>
                      <span className="product-rating">
                        ⭐ {product.rating}
                      </span>
                    </div>
                    <p className="product-category">
                      <span className="category-tag">{product.category}</span>
                    </p>
                    <p className="product-description">
                      {product.description.length > 80 
                        ? `${product.description.substring(0, 80)}...` 
                        : product.description
                      }
                    </p>
                    <div className="product-stock">
                      <span className={`stock-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                        {product.stock > 0 ? `В наличии: ${product.stock} шт.` : 'Нет в наличии'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          searchTerm.trim() && !loading && (
            <div className="no-results">
              <p>😕 Продукты не найдены</p>
              <p>Попробуйте изменить поисковый запрос</p>
            </div>
          )
        )}
      </div>
    </div>
  )
}

export default ProductSearch