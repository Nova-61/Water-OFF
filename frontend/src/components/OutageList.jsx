import React, { useState, useEffect } from 'react';
import { outageAPI } from '../api';
import { formatDate } from '../utils';

export function OutageList() {
  const [outages, setOutages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    outage_type: '',
    status: '',
    severity: '',
  });

  useEffect(() => {
    fetchOutages();
  }, [page, filters]);

  const fetchOutages = async () => {
    setLoading(true);
    try {
      const response = await outageAPI.getAll(page, 20);
      setOutages(response.data.results || response.data);
      if (response.data.count) {
        setTotalPages(Math.ceil(response.data.count / 20));
      }
      setError(null);
    } catch (err) {
      setError('Ошибка при загрузке отключений');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
    setPage(1);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Загрузка данных...</p>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-error">{error}</div>;
  }

  return (
    <div className="card">
      <h2>Все отключения</h2>

      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div className="form-group">
            <label>Тип отключения</label>
            <select name="outage_type" value={filters.outage_type} onChange={handleFilterChange}>
              <option value="">Все типы</option>
              <option value="hot_water">Горячая вода</option>
              <option value="cold_water">Холодная вода</option>
              <option value="electricity">Электричество</option>
              <option value="heating">Отопление</option>
            </select>
          </div>

          <div className="form-group">
            <label>Статус</label>
            <select name="status" value={filters.status} onChange={handleFilterChange}>
              <option value="">Все статусы</option>
              <option value="planned">Запланировано</option>
              <option value="in_progress">В процессе</option>
              <option value="completed">Завершено</option>
              <option value="cancelled">Отменено</option>
            </select>
          </div>

          <div className="form-group">
            <label>Серьезность</label>
            <select name="severity" value={filters.severity} onChange={handleFilterChange}>
              <option value="">Все уровни</option>
              <option value="1">1 - Низкая</option>
              <option value="2">2</option>
              <option value="3">3 - Средняя</option>
              <option value="4">4</option>
              <option value="5">5 - Высокая</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card-grid">
        {outages.length === 0 ? (
          <p>Отключений не найдено</p>
        ) : (
          outages.map(outage => (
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
                {outage.duration && <p><strong>Длительность:</strong> {outage.duration}</p>}
              </div>

              <p style={{ margin: '0.8rem 0', fontSize: '0.9rem' }}><strong>Описание:</strong> {outage.description}</p>

              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                <p style={{ margin: 0, fontSize: '0.8rem', color: '#999' }}>
                  Затронуто: <strong>{outage.affected_users}</strong> пользователей | 
                  Серьезность: <strong>{outage.severity}/5</strong>
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          {page > 1 && <a href="#" onClick={() => setPage(page - 1)}>← Назад</a>}
          <span>{page} / {totalPages}</span>
          {page < totalPages && <a href="#" onClick={() => setPage(page + 1)}>Далее →</a>}
        </div>
      )}
    </div>
  );
}

export default OutageList;
