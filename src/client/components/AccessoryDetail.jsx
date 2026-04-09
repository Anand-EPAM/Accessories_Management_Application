import React, { useEffect, useState } from 'react';
import { display, value } from '../utils/fields.js';

export default function AccessoryDetail({ service, accessoryId, onBack, onRequest }) {
  const [accessory, setAccessory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (accessoryId) {
      loadAccessory();
    }
  }, [accessoryId]);

  const loadAccessory = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await service.getAccessory(accessoryId);
      setAccessory(data);
    } catch (err) {
      setError('Failed to load accessory details: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading accessory details...</div>;
  }

  if (error) {
    return (
      <div>
        <div className="error">{error}</div>
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back to Catalog
        </button>
      </div>
    );
  }

  if (!accessory) {
    return (
      <div className="empty-state">
        <h3>Accessory not found</h3>
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back to Catalog
        </button>
      </div>
    );
  }

  const availableQty = parseInt(display(accessory.available_quantity) || '0', 10);
  const isAvailable = availableQty > 0 && display(accessory.status) === 'Active';

  return (
    <div>
      <div style={{marginBottom: '1rem'}}>
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back to Catalog
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start'}}>
            <div>
              <h1 className="card-title">{display(accessory.name)}</h1>
              {display(accessory.manufacturer) && (
                <p style={{color: '#6c757d', marginBottom: '0.5rem'}}>
                  {display(accessory.manufacturer)}
                  {display(accessory.model_number) && ` • Model: ${display(accessory.model_number)}`}
                </p>
              )}
            </div>
            <span className={`badge ${display(accessory.status) === 'Active' ? 'badge-success' : 'badge-secondary'}`}>
              {display(accessory.status)}
            </span>
          </div>
        </div>

        <div className="grid grid-2">
          {/* Description and Purpose */}
          <div>
            <h3 style={{marginBottom: '1rem'}}>Description</h3>
            <p style={{marginBottom: '1.5rem', lineHeight: '1.6'}}>
              {display(accessory.description)}
            </p>

            {display(accessory.purpose) && (
              <>
                <h3 style={{marginBottom: '1rem'}}>Purpose $[AMP] What it's for</h3>
                <p style={{marginBottom: '1.5rem', lineHeight: '1.6'}}>
                  {display(accessory.purpose)}
                </p>
              </>
            )}

            {display(accessory.how_it_works) && (
              <>
                <h3 style={{marginBottom: '1rem'}}>How it works</h3>
                <p style={{marginBottom: '1.5rem', lineHeight: '1.6'}}>
                  {display(accessory.how_it_works)}
                </p>
              </>
            )}
          </div>

          {/* Details and Actions */}
          <div>
            <h3 style={{marginBottom: '1rem'}}>Availability</h3>
            <div style={{marginBottom: '1.5rem'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                <span style={{fontWeight: '500'}}>Available:</span>
                <span className={availableQty > 0 ? '' : 'text-danger'} style={{fontWeight: 'bold'}}>
                  {availableQty} units
                </span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                <span style={{fontWeight: '500'}}>Total Inventory:</span>
                <span>{display(accessory.total_quantity)} units</span>
              </div>
              {display(accessory.location) && (
                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                  <span style={{fontWeight: '500'}}>Location:</span>
                  <span>{display(accessory.location)}</span>
                </div>
              )}
            </div>

            {display(accessory.price) && (
              <>
                <h3 style={{marginBottom: '1rem'}}>Pricing</h3>
                <div style={{marginBottom: '1.5rem'}}>
                  <div style={{display: 'flex', justifyContent: 'space-between'}}>
                    <span style={{fontWeight: '500'}}>Unit Price:</span>
                    <span style={{fontSize: '1.25rem', fontWeight: 'bold', color: '#28a745'}}>
                      ${display(accessory.price)}
                    </span>
                  </div>
                </div>
              </>
            )}

            <h3 style={{marginBottom: '1rem'}}>Category $[AMP] Requirements</h3>
            <div style={{marginBottom: '1.5rem'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                <span style={{fontWeight: '500'}}>Category:</span>
                <span className="badge badge-info">
                  {display(accessory.category).replace('_', ' ')}
                </span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                <span style={{fontWeight: '500'}}>Approval Required:</span>
                <span className={`badge ${display(accessory.requires_approval) === 'true' ? 'badge-warning' : 'badge-success'}`}>
                  {display(accessory.requires_approval) === 'true' ? 'Yes' : 'No'}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{display: 'flex', gap: '0.5rem', flexDirection: 'column'}}>
              <button 
                className="btn btn-primary"
                onClick={() => onRequest(value(accessory.sys_id))}
                disabled={!isAvailable}
                style={{width: '100%'}}
              >
                {isAvailable ? 'Request This Accessory' : 'Currently Unavailable'}
              </button>
              
              {!isAvailable && (
                <p style={{fontSize: '0.85rem', color: '#6c757d', textAlign: 'center', margin: '0.5rem 0'}}>
                  {availableQty === 0 ? 'Out of stock' : 'Not available for request'}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}