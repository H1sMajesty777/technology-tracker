import { useState, useEffect, useCallback } from 'react'

function useApi(url, options = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  const fetchData = useCallback(async (abortController) => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch(url, {
        ...options,
        signal: abortController?.signal
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      setData(result)
      
    } catch (err) {
      // Игнорируем ошибки отмены запроса
      if (err.name !== 'AbortError') {
        setError(err.message)
        console.error('Error fetching data:', err)
      }
    } finally {
      setLoading(false)
    }
  }, [url, JSON.stringify(options)])

  useEffect(() => {
    const abortController = new AbortController()

    if (url) {
      fetchData(abortController)
    }

    return () => {
      abortController.abort()
    }
  }, [url, fetchData, retryCount])

  const refetch = useCallback(() => {
    setRetryCount(prev => prev + 1)
  }, [])

  const mutate = useCallback(async (newData, method = 'PUT') => {
    try {
      setLoading(true)
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        },
        body: JSON.stringify(newData),
        ...options
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      setData(result)
      return result
      
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [url, options])

  return {
    data,
    loading,
    error,
    refetch,
    mutate,
    retryCount,
    setData // Для локального обновления данных
  }
}

export default useApi