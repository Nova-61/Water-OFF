import React, { useState } from 'react';
import { userRequestAPI } from '../api';

export function ReportForm() {
  const [formData, setFormData] = useState({
    address: '',
    entrance: '',
    floor: '',
    apartment: '',
    problem_type: 'no_hot_water',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await userRequestAPI.create(formData);
      setSubmitted(true);
      setFormData({
        address: '',
        entrance: '',
        floor: '',
        apartment: '',
        problem_type: 'no_hot_water',
        description: '',
      });
      
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError('Ошибка при отправке обращения. Попробуйте еще раз.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Подать обращение</h2>
      <p style={{ marginBottom: '1.5rem', color: '#666' }}>
        Если у вас есть проблемы с коммунальными услугами, заполните форму ниже
      </p>

      {submitted && (
        <div className="alert alert-success">
          ✓ Ваше обращение успешно отправлено! Мы свяжемся с вами в ближайшее время.
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          ✗ {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div className="form-group">
            <label>Адрес *</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Ул. Главная, 15"
              required
            />
          </div>

          <div className="form-group">
            <label>Подъезд</label>
            <input
              type="text"
              name="entrance"
              value={formData.entrance}
              onChange={handleChange}
              placeholder="1"
            />
          </div>

          <div className="form-group">
            <label>Этаж</label>
            <input
              type="text"
              name="floor"
              value={formData.floor}
              onChange={handleChange}
              placeholder="2"
            />
          </div>

          <div className="form-group">
            <label>Квартира</label>
            <input
              type="text"
              name="apartment"
              value={formData.apartment}
              onChange={handleChange}
              placeholder="10"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Тип проблемы *</label>
          <select
            name="problem_type"
            value={formData.problem_type}
            onChange={handleChange}
            required
          >
            <option value="no_hot_water">Нет горячей воды</option>
            <option value="no_water">Нет воды</option>
            <option value="no_electricity">Нет электричества</option>
            <option value="no_heating">Нет отопления</option>
          </select>
        </div>

        <div className="form-group">
          <label>Описание проблемы</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Расскажите подробнее о проблеме..."
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Отправка...' : 'Отправить обращение'}
        </button>
      </form>
    </div>
  );
}

export default ReportForm;
