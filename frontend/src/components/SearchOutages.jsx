import React, { useState } from 'react';
import { outageAPI } from '../api';
import { formatDate } from '../utils';

export function SearchOutages() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setSearching(true);
    setSearched(true);
    setError(null);

    try {
      const response = await outageAPI.search(query);
      setResults(response.data);
    } catch (err) {
      setError('Ошибка при поиске');
      console.error(err);
    } finally {
      setSearching(false);
    }
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  return (
    <div className="card">
      <h2>Поиск отключений</h2>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Введите адрес (например: ул. Ленина, 42)..."
        />
        <button type="submit" className="btn btn-primary" disabled={searching}>
          {searching ? 'Поиск...' : 'Поиск'}
        </button>
      </form>

      {error && (
        <div className="alert alert-error" style={{ marginTop: '1rem' }}>
          {error}
        </div>
      )}

      {searched && !searching && (
        <>
          <p style={{ marginTop: '1rem', color: '#666' }}>
            Найдено результатов: <strong>{results.length}</strong>
          </p>

          {results.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '2rem', color: '#999' }}>
              По вашему запросу ничего не найдено
            </p>
          ) : (
            <div className="card-grid" style={{ marginTop: '1rem' }}>
              {results.map(outage => (
                <div key={outage.id} className="card" style={{ marginBottom: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                    <h3 style={{ margin: 0, marginRight: '1rem' }}>{outage.address_info.address}</h3>
                    <span className={`status-badge status-${outage.status}`}>{outage.status}</span>
                  </div>

                  <div style={{ marginBottom: '0.8rem' }}>
                    <span className={`type-badge type-${outage.outage_type}`}>
                      {outage.outage_type === 'hot_water' && 'Горячая вода'}
                      {outage.outage_type === 'cold_water' && 'Холодная вода'}
                      {outage.outage_type === 'electricity' && 'Электричество'}
                      {outage.outage_type === 'heating' && 'Отопление'}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.9rem', marginBottom: '0.8rem', color: '#555' }}>
                    <p><strong>Начало:</strong> {formatDate(outage.start_date)}</p>
                    <p><strong>Конец:</strong> {formatDate(outage.end_date)}</p>
                  </div>

                  <p style={{ margin: '0.8rem 0', fontSize: '0.9rem' }}>
                    {outage.description}
                  </p>

                  <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: '#999' }}>
                      Затронуто: <strong>{outage.affected_users}</strong> пользователей | 
                      Серьезность: <strong>{outage.severity}/5</strong> |
                      Активно: <strong>{outage.is_active ? 'Да' : 'Нет'}</strong>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default SearchOutages;
