import React, { useState, useEffect } from 'react';
import { userRequestAPI } from '../api';

export function UserRequestsList() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchRequests();
  }, [page]);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const response = await userRequestAPI.getAll(page);
      setRequests(response.data.results || response.data);
      setError(null);
    } catch (err) {
      setError('Ошибка при загрузке обращений');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      new: '#3498db',
      in_process: '#f39c12',
      resolved: '#27ae60',
    };
    return colors[status] || '#95a5a6';
  };

  const getStatusLabel = (status) => {
    const labels = {
      new: 'Новое',
      in_process: 'В обработке',
      resolved: 'Решено',
    };
    return labels[status] || status;
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div className="card">
      <h2>📬 Поступившие обращения</h2>
      {error && <div className="alert alert-error">{error}</div>}

      {requests.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#999' }}>Обращений пока нет</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #ddd', background: '#f9f9f9' }}>
                <th style={{ padding: '0.8rem', textAlign: 'left' }}>Адрес</th>
                <th style={{ padding: '0.8rem', textAlign: 'left' }}>Проблема</th>
                <th style={{ padding: '0.8rem', textAlign: 'left' }}>Статус</th>
                <th style={{ padding: '0.8rem', textAlign: 'left' }}>Дата</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(req => (
                <tr key={req.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '0.8rem' }}><strong>{req.address}</strong></td>
                  <td style={{ padding: '0.8rem' }}>
                    {req.problem_type === 'no_hot_water' && '🔥 Горячая вода'}
                    {req.problem_type === 'no_water' && '💧 Вода'}
                    {req.problem_type === 'no_electricity' && '⚡ Электричество'}
                    {req.problem_type === 'no_heating' && '🔥 Отопление'}
                  </td>
                  <td style={{ padding: '0.8rem' }}>
                    <span style={{
                      background: getStatusColor(req.status),
                      color: 'white',
                      padding: '0.3rem 0.8rem',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                    }}>
                      {getStatusLabel(req.status)}
                    </span>
                  </td>
                  <td style={{ padding: '0.8rem', fontSize: '0.9rem', color: '#666' }}>
                    {new Date(req.created_at).toLocaleDateString('ru-RU')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default UserRequestsList;
