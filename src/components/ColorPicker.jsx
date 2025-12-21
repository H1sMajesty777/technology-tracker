import { useState } from 'react'
import './ColorPicker.css'

function ColorDisplay({ color }) {
  return (
    <div 
      className="color-display"
      style={{ 
        backgroundColor: color,
      }}
    >
      <p>Выбранный цвет: {color}</p>
    </div>
  )
}

function ColorControls({ color, onColorChange }) {
  const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff8800', '#8800ff']
  
  return (
    <div className="color-controls">
      <h3>Выберите цвет:</h3>
      <div className="color-buttons">
        {colors.map(col => (
          <button
            key={col}
            className={`color-btn ${color === col ? 'active' : ''}`}
            style={{ backgroundColor: col }}
            onClick={() => onColorChange(col)}
            aria-label={`Выбрать цвет ${col}`}
          >
            {color === col && '✓'}
          </button>
        ))}
      </div>
    </div>
  )
}

function ColorPicker() {
  const [selectedColor, setSelectedColor] = useState('#ff0000')
  
  return (
    <div className="color-picker">
      <h2>🎨 Выбор цвета</h2>
      <ColorDisplay color={selectedColor} />
      <ColorControls 
        color={selectedColor}
        onColorChange={setSelectedColor}
      />
      <div className="color-info">
        <p><strong>HEX:</strong> {selectedColor}</p>
        <p><strong>RGB:</strong> {hexToRgb(selectedColor)}</p>
      </div>
    </div>
  )
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? 
    `rgb(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)})` 
    : 'Некорректный HEX'
}

export default ColorPicker