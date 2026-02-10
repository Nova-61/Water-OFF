import React, { useState, useEffect } from 'react';
import { outageAPI } from '../api';
import { formatDate } from '../utils';

export function Dashboard() {
  const [activeOutages, setActiveOutages] = useState([]);
  const [upcomingOutages, setUpcomingOutages] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [activeRes, upcomingRes, statsRes] = await Promise.all([
        outageAPI.getActive(),
        outageAPI.getUpcoming(),
        outageAPI.getStatistics(),
      ]);

      setActiveOutages(activeRes.data);
      setUpcomingOutages(upcomingRes.data);
      setStats(statsRes.data);
      setError(null);
    } catch (err) {
      setError('Ошибка при загрузке данных');
      console.error(err);
    } finally {
      setLoading(false);
    }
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
    <>
      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Всего отключений</h3>
            <div className="number">{stats.total_outages}</div>
          </div>
          <div className="stat-card active">
            <h3>Активные сейчас</h3>
            <div className="number">{stats.active_outages}</div>
          </div>
          <div className="stat-card upcoming">
            <h3>Предстоящие</h3>
            <div className="number">{stats.upcoming_outages}</div>
          </div>
          <div className="stat-card">
            <h3>Завершено</h3>
            <div className="number">{stats.completed_outages}</div>
          </div>
        </div>
      )}

      {activeOutages.length > 0 && (
        <div className="card">
          <h2>⚠️ Активные отключения прямо сейчас</h2>
          <div className="card-grid">
            {activeOutages.map(outage => (
              <div key={outage.id} className="card" style={{ marginBottom: 0, borderLeft: '4px solid #e74c3c' }}>
                <h3 style={{ margin: 0, color: '#e74c3c', marginBottom: '0.5rem' }}>
                  {outage.address_info.address}
                </h3>
                <span className={`type-badge type-${outage.outage_type}`}>
                  {outage.outage_type === 'hot_water' && '🔥 Горячая вода'}
                  {outage.outage_type === 'cold_water' && '💧 Холодная вода'}
                  {outage.outage_type === 'electricity' && '⚡ Электричество'}
                  {outage.outage_type === 'heating' && '🔥 Отопление'}
                </span>
                <div style={{ fontSize: '0.9rem', margin: '0.8rem 0', color: '#555' }}>
                  <p><strong>Конец в:</strong> {formatDate(outage.end_date)}</p>
                  <p><strong>Описание:</strong> {outage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {upcomingOutages.length > 0 && (
        <div className="card">
          <h2>📅 Предстоящие отключения</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #ddd' }}>
                  <th style={{ padding: '0.8rem', textAlign: 'left' }}>Адрес</th>
                  <th style={{ padding: '0.8rem', textAlign: 'left' }}>Тип</th>
                  <th style={{ padding: '0.8rem', textAlign: 'left' }}>Начало</th>
                  <th style={{ padding: '0.8rem', textAlign: 'left' }}>Конец</th>
                </tr>
              </thead>
              <tbody>
                {upcomingOutages.map(outage => (
                  <tr key={outage.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '0.8rem' }}><strong>{outage.address_info.address}</strong></td>
                    <td style={{ padding: '0.8rem' }}>
                      {outage.outage_type === 'hot_water' && '🔥 Горячая вода'}
                      {outage.outage_type === 'cold_water' && '💧 Холодная вода'}
                      {outage.outage_type === 'electricity' && '⚡ Электричество'}
                      {outage.outage_type === 'heating' && '🔥 Отопление'}
                    </td>
                    <td style={{ padding: '0.8rem' }}>{formatDate(outage.start_date)}</td>
                    <td style={{ padding: '0.8rem' }}>{formatDate(outage.end_date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeOutages.length === 0 && upcomingOutages.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <h2>✓ Хорошие новости!</h2>
          <p style={{ fontSize: '1.1rem', color: '#27ae60' }}>
            На данный момент активных или предстоящих отключений не имеется.
          </p>
        </div>
      )}
    </>
  );
}

export default Dashboard;
