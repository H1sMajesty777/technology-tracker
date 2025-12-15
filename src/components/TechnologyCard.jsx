import { useState } from 'react';
import './TechnologyCard.css';

function TechnologyCard({ technology, onStatusChange, onNotesChange }) {
  const { title, description, status, notes } = technology;
  const [isEditing, setIsEditing] = useState(false);
  const [currentNotes, setCurrentNotes] = useState(notes || '');

  const getStatusColor = () => {
    switch (status) {
      case 'completed': return '#4CAF50';
      case 'in-progress': return '#FF9800';
      default: return '#F44336';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'completed': return 'Завершено ✓';
      case 'in-progress': return 'В процессе ⏳';
      default: return 'Не начато ❌';
    }
  };

  const handleSaveNotes = () => {
    onNotesChange(currentNotes);
    setIsEditing(false);
  };

  return (
    <div 
      className="technology-card" 
      style={{ borderLeft: `5px solid ${getStatusColor()}` }}
      onClick={(e) => {
        if (!e.target.closest('.notes-section')) {
          onStatusChange();
        }
      }}
    >
      <div className="card-header">
        <h3>{title}</h3>
        <div className="status-badge" style={{ backgroundColor: getStatusColor() }}>
          {getStatusText()}
        </div>
      </div>
      
      <p className="description">{description}</p>
      
      <div className="notes-section">
        <div className="notes-header">
          <h4>📝 Мои заметки:</h4>
          {!isEditing ? (
            <button onClick={() => setIsEditing(true)} className="btn-edit-notes">
              {notes ? '✏️ Редактировать' : '➕ Добавить заметки'}
            </button>
          ) : (
            <button onClick={handleSaveNotes} className="btn-save-notes">
              💾 Сохранить
            </button>
          )}
        </div>
        
        {isEditing ? (
          <textarea
            className="notes-input"
            value={currentNotes}
            onChange={(e) => setCurrentNotes(e.target.value)}
            placeholder="Записывайте сюда важные моменты..."
            rows="3"
            autoFocus
          />
        ) : (
          <div className="notes-display">
            {notes ? (
              <p className="notes-content">{notes}</p>
            ) : (
              <p className="notes-placeholder">Нет заметок. Нажмите "Добавить заметки"</p>
            )}
          </div>
        )}
        
        <div className="notes-hint">
          {notes ? `Заметка сохранена (${notes.length} символов)` : 'Добавьте заметку'}
        </div>
      </div>
      
      <div className="card-footer">
        <span className="hint">Кликни на карточку для изменения статуса →</span>
      </div>
    </div>
  );
}

export default TechnologyCard;