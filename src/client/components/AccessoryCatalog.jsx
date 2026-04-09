import React, { useEffect, useState } from 'react';
import { display, value } from '../utils/fields.js';

export default function AccessoryCatalog({ service, onSelectAccessory, onRequestAccessory }) {
  const [accessories, setAccessories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    category: '',
    status: 'active'
  });

  useEffect(() => {
    loadAccessories();
  }, [filters]);

  const loadAccessories = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await service.getAccessories(filters);
      setAccessories(data);
    } catch (err) {
      setError('Failed to load accessories: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, newValue) => {
    setFilters(prev => ({ ...prev, [field]: newValue }));
  };

  const getCategoryBadgeClass = (category) => {
    switch (display(category).toLowerCase()) {
      case 'electronics': return 'badge-info';
      case 'tools': return 'badge-warning';
      case 'office supplies': return 'badge-secondary';
      case 'hardware': return 'badge-danger';
      case 'software': return 'badge-success';
      default: return 'badge-secondary';
    }
  };

  if (loading) {
    return <div className="loading">Loading accessories catalog...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div>
      <div className="card-header">
        <h1 className="card-title">Accessories Catalog</h1>
        <p>Browse available accessories and submit requests</p>
      </div>

      {/* Filters */}
      <div className="card">
        <h3 style={{marginBottom: '1rem'}}>Filters</h3>
        <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
          <div className="form-group" style={{minWidth: '200px'}}>
            <label className="form-label">Category</label>
            <select 
              className="form-control"
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="electronics">Electronics</option>
              <option value="tools">Tools</option>
              <option value="office_supplies">Office Supplies</option>
              <option value="hardware">Hardware</option>
              <option value="software">Software</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className="form-group" style={{minWidth: '200px'}}>
            <label className="form-label">Status</label>
            <select 
              className="form-control"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="discontinued">Discontinued</option>
            </select>
          </div>
        </div>
      </div>

      {/* Accessories Grid */}
      {accessories.length === 0 ? (
        <div className="empty-state">
          <h3>No accessories found</h3>
          <p>Try adjusting your filters or check back later.</p>
        </div>
      ) : (
        <div className="grid grid-2">
          {accessories.map(accessory => {
            const availableQty = parseInt(display(accessory.available_quantity) || '0', 10);
            const isAvailable = availableQty > 0 && display(accessory.status) === 'Active';
            
            return (
              <div key={value(accessory.sys_id)} className="card">
                <div style={{marginBottom: '1rem'}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem'}}>
                    <h4 style={{margin: 0, flex: 1}}>{display(accessory.name)}</h4>
                    <span className={`badge ${getCategoryBadgeClass(accessory.category)}`}>
                      {display(accessory.category).replace('_', ' ')}
                    </span>
                  </div>
                  
                  {display(accessory.manufacturer) && (
                    <p style={{fontSize: '0.9rem', color: '#6c757d', margin: '0.25rem 0'}}>
                      {display(accessory.manufacturer)}
                      {display(accessory.model_number) && ` • ${display(accessory.model_number)}`}
                    </p>
                  )}
                </div>

                <p style={{color: '#495057', marginBottom: '1rem', minHeight: '3rem', lineHeight: '1.4'}}>
                  {display(accessory.description)}
                </p>

                <div style={{marginBottom: '1rem'}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                    <span style={{fontWeight: '500'}}>Available:</span>
                    <span className={availableQty > 0 ? 'text-success' : 'text-danger'}>
                      {availableQty} / {display(accessory.total_quantity)}
                    </span>
                  </div>
                  
                  {display(accessory.price) && (
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                      <span style={{fontWeight: '500'}}>Price:</span>
                      <span>${display(accessory.price)}</span>
                    </div>
                  )}
                  
                  <div style={{display: 'flex', justifyContent: 'space-between'}}>
                    <span style={{fontWeight: '500'}}>Status:</span>
                    <span className={`badge ${display(accessory.status) === 'Active' ? 'badge-success' : 'badge-secondary'}`}>
                      {display(accessory.status)}
                    </span>
                  </div>
                </div>

                <div style={{display: 'flex', gap: '0.5rem'}}>
                  <button 
                    className="btn btn-outline"
                    onClick={() => onSelectAccessory(value(accessory.sys_id))}
                  >
                    View Details
                  </button>
                  <button 
                    className="btn btn-primary"
                    onClick={() => onRequestAccessory(value(accessory.sys_id))}
                    disabled={!isAvailable}
                    title={!isAvailable ? 'Not available for request' : 'Request this accessory'}
                  >
                    {isAvailable ? 'Request' : 'Unavailable'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}