import './SearchBox.css';

function SearchBox({ technologies, onSearch }) {
  const handleSearch = (e) => {
    onSearch(e.target.value);
  };

  const clearSearch = () => {
    onSearch('');
    const input = document.querySelector('.search-input');
    if (input) input.value = '';
  };

  return (
    <div className="search-box">
      <div className="search-header">
        <h3>🔍 Поиск технологий</h3>
        <div className="search-stats">Всего: {technologies.length}</div>
      </div>
      <div className="search-input-container">
        <input
          type="text"
          placeholder="Поиск по названию или описанию..."
          onChange={handleSearch}
          className="search-input"
        />
        <button onClick={clearSearch} className="clear-btn" title="Очистить поиск">✕</button>
      </div>
      <div className="search-hint">
        <span>Ищите по ключевым словам: "React", "API", "CSS" и т.д.</span>
      </div>
    </div>
  );
}

export default SearchBox;