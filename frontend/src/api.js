import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API для отключений
export const outageAPI = {
  getAll: (page = 1, pageSize = 20) => 
    api.get('/report/', { params: { page, page_size: pageSize } }),
  
  getActive: () => 
    api.get('/report/active/'),
  
  getUpcoming: () => 
    api.get('/report/upcoming/'),
  
  getByAddress: (address) => 
    api.get('/report/by_address/', { params: { address } }),
  
  getById: (id) => 
    api.get(`/report/${id}/`),
  
  search: (address) => 
    api.get('/search/', { params: { address } }),
  
  getStatistics: () => 
    api.get('/report/statistics/'),
};

// API для обращений граждан
export const userRequestAPI = {
  create: (data) => 
    api.post('/addres_info/', data),
  
  getAll: (page = 1) => 
    api.get('/addres_info/', { params: { page } }),
  
  getById: (id) => 
    api.get(`/addres_info/${id}/`),
  
  update: (id, data) => 
    api.put(`/addres_info/${id}/`, data),
  
  delete: (id) => 
    api.delete(`/addres_info/${id}/`),
};

// API для виджета
export const widgetAPI = {
  getData: (address = '') => 
    api.get('/widget-data/', { params: { address } }),
};

export default api;
