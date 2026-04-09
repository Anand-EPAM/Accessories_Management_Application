import React, { useState, useEffect } from 'react';
import { AccessoryService } from './services/AccessoryService.js';
import Dashboard from './components/Dashboard.jsx';
import AccessoryCatalog from './components/AccessoryCatalog.jsx';
import AccessoryDetail from './components/AccessoryDetail.jsx';
import RequestForm from './components/RequestForm.jsx';
import RequestList from './components/RequestList.jsx';
import './app.css';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [viewParams, setViewParams] = useState(null);
  const [service] = useState(() => new AccessoryService());

  // Handle hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'dashboard';
      const [view, ...params] = hash.split('/');
      setCurrentView(view);
      setViewParams(params.join('/'));
    };
    
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial load
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (view, params) => {
    window.location.hash = params ? `${view}/${params}` : view;
  };

  // Navigation menu
  const renderNav = () => (
    <nav className="app-nav">
      <div className="nav-brand">
        <h2>Accessories Management</h2>
      </div>
      <div className="nav-links">
        <button 
          className={currentView === 'dashboard' ? 'nav-link active' : 'nav-link'}
          onClick={() => navigate('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={currentView === 'catalog' ? 'nav-link active' : 'nav-link'}
          onClick={() => navigate('catalog')}
        >
          Browse Catalog
        </button>
        <button 
          className={currentView === 'request' ? 'nav-link active' : 'nav-link'}
          onClick={() => navigate('request')}
        >
          New Request
        </button>
        <button 
          className={currentView === 'requests' ? 'nav-link active' : 'nav-link'}
          onClick={() => navigate('requests')}
        >
          My Requests
        </button>
      </div>
    </nav>
  );

  // Route to appropriate component
  const renderView = () => {
    switch(currentView) {
      case 'catalog':
        return (
          <AccessoryCatalog 
            service={service}
            onSelectAccessory={(id) => navigate('detail', id)}
            onRequestAccessory={(id) => navigate('request', id)}
          />
        );
      case 'detail':
        return (
          <AccessoryDetail 
            service={service}
            accessoryId={viewParams}
            onBack={() => navigate('catalog')}
            onRequest={(id) => navigate('request', id)}
          />
        );
      case 'request':
        return (
          <RequestForm 
            service={service}
            accessoryId={viewParams}
            onSuccess={() => navigate('requests')}
            onCancel={() => navigate('catalog')}
          />
        );
      case 'requests':
        return <RequestList service={service} />;
      default:
        return <Dashboard service={service} onNavigate={navigate} />;
    }
  };

  return (
    <div className="app">
      {renderNav()}
      <main className="app-main">
        {renderView()}
      </main>
    </div>
  );
}