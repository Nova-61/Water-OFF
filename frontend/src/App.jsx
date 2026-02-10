import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import OutageList from './components/OutageList';
import SearchOutages from './components/SearchOutages';
import ReportForm from './components/ReportForm';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleNavClick = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <header>
        <div className="container">
          <h1>⚡ Система мониторинга отключений</h1>
          <p>Получайте актуальную информацию об отключениях коммунальных услуг</p>
          
          <nav>
            <Link 
              to="/" 
              onClick={() => handleNavClick('dashboard')}
              className={currentPage === 'dashboard' ? 'active' : ''}
            >
              📊 Главная
            </Link>
            <Link 
              to="/outages" 
              onClick={() => handleNavClick('outages')}
              className={currentPage === 'outages' ? 'active' : ''}
            >
              📋 Все отключения
            </Link>
            <Link 
              to="/search" 
              onClick={() => handleNavClick('search')}
              className={currentPage === 'search' ? 'active' : ''}
            >
              🔍 Поиск
            </Link>
            <Link 
              to="/report" 
              onClick={() => handleNavClick('report')}
              className={currentPage === 'report' ? 'active' : ''}
            >
              📝 Подать обращение
            </Link>
          </nav>
        </div>
      </header>

      <main className="container" style={{ flex: 1 }}>
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'outages' && <OutageList />}
        {currentPage === 'search' && <SearchOutages />}
        {currentPage === 'report' && <ReportForm />}
      </main>

      <footer>
        <div className="container">
          <p><strong>Система мониторинга отключений коммунальных услуг</strong></p>
          <p>© 2026 | Все права защищены</p>
          <p>
            <a href="https://github.com" style={{ color: 'white', textDecoration: 'none' }}>
              GitHub
            </a>
            {' | '}
            <a href="mailto:support@example.com" style={{ color: 'white', textDecoration: 'none' }}>
              Поддержка
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
