import React, { useEffect, useState } from 'react';
import { display, value } from '../utils/fields.js';

export default function RequestForm({ service, accessoryId, onSuccess, onCancel }) {
  const [accessory, setAccessory] = useState(null);
  const [formData, setFormData] = useState({
    quantity_requested: '1',
    business_justification: '',
    urgency: 'medium',
    comments: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loadingAccessory, setLoadingAccessory] = useState(!!accessoryId);

  useEffect(() => {
    if (accessoryId) {
      loadAccessory();
    }
  }, [accessoryId]);

  const loadAccessory = async () => {
    try {
      setLoadingAccessory(true);
      const data = await service.getAccessory(accessoryId);
      setAccessory(data);
    } catch (err) {
      setError('Failed to load accessory details: ' + err.message);
    } finally {
      setLoadingAccessory(false);
    }
  };

  const handleInputChange = (field, newValue) => {
    setFormData(prev => ({ ...prev, [field]: newValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!accessory) {
      setError('Please select an accessory first.');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const requestData = {
        accessory: value(accessory.sys_id),
        quantity_requested: formData.quantity_requested,
        business_justification: formData.business_justification,
        urgency: formData.urgency,
        comments: formData.comments,
        state: 'submitted'
      };

      await service.createRequest(requestData);
      onSuccess();
    } catch (err) {
      setError('Failed to submit request: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loadingAccessory) {
    return <div className="loading">Loading accessory information...</div>;
  }

  const maxQuantity = accessory ? parseInt(display(accessory.available_quantity) || '0', 10) : 0;
  const isAvailable = accessory && maxQuantity > 0 && display(accessory.status) === 'Active';

  return (
    <div>
      <div style={{marginBottom: '1rem'}}>
        <button className="btn btn-secondary" onClick={onCancel}>
          ← Back
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <h1 className="card-title">New Accessory Request</h1>
          <p>Complete this form to request an accessory from our catalog.</p>
        </div>

        {error && <div className="error">{error}</div>}

        {accessory && (
          <div style={{marginBottom: '1.5rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '6px'}}>
            <h3 style={{marginBottom: '0.5rem'}}>{display(accessory.name)}</h3>
            <p style={{color: '#6c757d', marginBottom: '0.5rem'}}>
              {display(accessory.description)}
            </p>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <span>Available: <strong>{display(accessory.available_quantity)} units</strong></span>
              <span className={`badge ${isAvailable ? 'badge-success' : 'badge-danger'}`}>
                {isAvailable ? 'Available' : 'Unavailable'}
              </span>
            </div>
            {display(accessory.requires_approval) === 'true' && (
              <div style={{marginTop: '0.5rem', padding: '0.5rem', backgroundColor: '#fff3cd', borderRadius: '4px'}}>
                <small style={{color: '#856404'}}>
                  <strong>Note:</strong> This accessory requires manager approval.
                </small>
              </div>
            )}
          </div>
        )}

        {!isAvailable && accessory && (
          <div className="error">
            This accessory is currently unavailable for request.
            {maxQuantity === 0 && ' It is out of stock.'}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Quantity Requested *</label>
            <select
              className="form-control"
              value={formData.quantity_requested}
              onChange={(e) => handleInputChange('quantity_requested', e.target.value)}
              required
              // disabled={!isAvailable}
            >
              {Array.from({ length: Math.min(maxQuantity, 10) }, (_, i) => (
                <option key={i + 1} value={i + 1}>{i + 1}</option>
              ))}
            </select>
            <small style={{color: '#6c757d'}}>
              Maximum available: {maxQuantity} units
            </small>
          </div>

          <div className="form-group">
            <label className="form-label">Business Justification *</label>
            <textarea
              className="form-control"
              rows="4"
              value={formData.business_justification}
              onChange={(e) => handleInputChange('business_justification', e.target.value)}
              placeholder="Please explain why you need this accessory and how it will be used for business purposes..."
              required
              disabled={!isAvailable}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Urgency</label>
            <select
              className="form-control"
              value={formData.urgency}
              onChange={(e) => handleInputChange('urgency', e.target.value)}
              disabled={!isAvailable}
            >
              <option value="low">Low - Can wait weeks</option>
              <option value="medium">Medium - Needed within days</option>
              <option value="high">High - Needed ASAP</option>
              <option value="critical">Critical - Blocking work</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Additional Comments</label>
            <textarea
              className="form-control"
              rows="3"
              value={formData.comments}
              onChange={(e) => handleInputChange('comments', e.target.value)}
              placeholder="Any additional information or special requirements..."
              disabled={!isAvailable}
            />
          </div>

          <div style={{display: 'flex', gap: '0.5rem', justifyContent: 'flex-end'}}>
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={onCancel}
              disabled={loading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading || !isAvailable}
            >
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}