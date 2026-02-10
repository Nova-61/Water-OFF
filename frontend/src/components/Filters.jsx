import React, { useState } from 'react';

export function Filters({ onFilterChange, filters }) {
  const [expanded, setExpanded] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  return (
    <div className="card" style={{ marginBottom: '1.5rem' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
        }}
        onClick={() => setExpanded(!expanded)}
      >
        <h3 style={{ margin: 0 }}>🔍 Фильтры</h3>
        <span style={{ fontSize: '1.2rem' }}>{expanded ? '▼' : '▶'}</span>
      </div>

      {expanded && (
        <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div className="form-group">
            <label>Тип отключения</label>
            <select name="type" value={filters.type || ''} onChange={handleChange}>
              <option value="">Все типы</option>
              <option value="hot_water">🔥 Горячая вода</option>
              <option value="cold_water">💧 Холодная вода</option>
              <option value="electricity">⚡ Электричество</option>
              <option value="heating">🔥 Отопление</option>
            </select>
          </div>

          <div className="form-group">
            <label>Статус</label>
            <select name="status" value={filters.status || ''} onChange={handleChange}>
              <option value="">Все статусы</option>
              <option value="planned">📅 Запланировано</option>
              <option value="in_progress">⏳ В процессе</option>
              <option value="completed">✅ Завершено</option>
              <option value="cancelled">❌ Отменено</option>
            </select>
          </div>

          <div className="form-group">
            <label>Серьезность</label>
            <select name="severity" value={filters.severity || ''} onChange={handleChange}>
              <option value="">Все уровни</option>
              <option value="1">1 - Низкая</option>
              <option value="2">2</option>
              <option value="3">3 - Средняя</option>
              <option value="4">4</option>
              <option value="5">5 - Высокая</option>
            </select>
          </div>

          <div className="form-group">
            <label>Запланировано</label>
            <select name="planned" value={filters.planned || ''} onChange={handleChange}>
              <option value="">Все</option>
              <option value="true">Запланированные</option>
              <option value="false">Аварийные</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

export default Filters;
