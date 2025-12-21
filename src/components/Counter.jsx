import { useState } from 'react'
import './Counter.css'

function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(prev => prev + 1)
  }

  const decrement = () => {
    setCount(prev => prev - 1)
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <div className="counter">
      <h2>Счетчик: {count}</h2>
      <div className="counter-buttons">
        <button onClick={decrement} className="btn btn-decrement">
          -1
        </button>
        <button onClick={reset} className="btn btn-reset">
          Сбросить
        </button>
        <button onClick={increment} className="btn btn-increment">
          +1
        </button>
      </div>
      <p>Текущее значение: <strong>{count}</strong></p>
    </div>
  )
}

export default Counter