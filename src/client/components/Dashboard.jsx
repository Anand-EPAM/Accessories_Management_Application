import React, { useEffect, useState } from 'react';
import { display } from '../utils/fields.js';

export default function Dashboard({ service, onNavigate }) {
  const [stats, setStats] = useState({
    totalAccessories: 0,
    availableAccessories: 0,
    pendingRequests: 0,
    recentAccessories: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get all accessories
      const accessories = await service.getAccessories();
      
      // Get pending requests
      const requests = await service.getRequests({ state: 'submitted,pending_approval' });

      // Calculate stats
      const totalAccessories = accessories.length;
      const availableAccessories = accessories.filter(acc => 
        parseInt(display(acc.available_quantity) || '0', 10) > 0 && 
        display(acc.status) === 'Active'
      ).length;
      const pendingRequests = requests.length;
      const recentAccessories = accessories.slice(0, 5);

      setStats({
        totalAccessories,
        availableAccessories,
        pendingRequests,
        recentAccessories
      });
    } catch (err) {
      setError('Failed to load dashboard data: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div>
      <div className="card-header">
        <h1 className="card-title">Accessories Management Dashboard</h1>
        <p>Welcome! Browse our accessories catalog and manage your requests.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-3">
        <div className="card">
          <h3 style={{fontSize: '2rem', fontWeight: 'bold', color: '#007bff', marginBottom: '0.5rem'}}>
            {stats.totalAccessories}
          </h3>
          <p style={{color: '#6c757d', marginBottom: '1rem'}}>Total Accessories</p>
          <button className="btn btn-outline" onClick={() => onNavigate('catalog')}>
            Browse Catalog
          </button>
        </div>

        <div className="card">
          <h3 style={{fontSize: '2rem', fontWeight: 'bold', color: '#28a745', marginBottom: '0.5rem'}}>
            {stats.availableAccessories}
          </h3>
          <p style={{color: '#6c757d', marginBottom: '1rem'}}>Available Now</p>
          <button className="btn btn-primary" onClick={() => onNavigate('request')}>
            Make Request
          </button>
        </div>

        <div className="card">
          <h3 style={{fontSize: '2rem', fontWeight: 'bold', color: '#ffc107', marginBottom: '0.5rem'}}>
            {stats.pendingRequests}
          </h3>
          <p style={{color: '#6c757d', marginBottom: '1rem'}}>Pending Requests</p>
          <button className="btn btn-secondary" onClick={() => onNavigate('requests')}>
            View Requests
          </button>
        </div>
      </div>

      {/* Recent Accessories */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Featured Accessories</h2>
        </div>
        {stats.recentAccessories.length === 0 ? (
          <div className="empty-state">
            <h3>No accessories available</h3>
            <p>Check back later or contact your administrator.</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {stats.recentAccessories.map(accessory => (
              <div key={display(accessory.sys_id)} className="card">
                <h4 style={{marginBottom: '0.5rem'}}>{display(accessory.name)}</h4>
                <p style={{color: '#6c757d', marginBottom: '1rem', minHeight: '3rem'}}>
                  {display(accessory.description)}
                </p>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                  <span className={`badge ${display(accessory.status) === 'Active' ? 'badge-success' : 'badge-secondary'}`}>
                    {display(accessory.status)}
                  </span>
                  <span style={{fontWeight: '500'}}>
                    Available: {display(accessory.available_quantity)}
                  </span>
                </div>
                <div style={{display: 'flex', gap: '0.5rem'}}>
                  <button 
                    className="btn btn-outline"
                    onClick={() => onNavigate('detail', display(accessory.sys_id))}
                  >
                    View Details
                  </button>
                  <button 
                    className="btn btn-primary"
                    onClick={() => onNavigate('request', display(accessory.sys_id))}
                    disabled={parseInt(display(accessory.available_quantity) || '0', 10) === 0}
                  >
                    Request
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}