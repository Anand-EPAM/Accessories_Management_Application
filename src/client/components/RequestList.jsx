import React, { useEffect, useState } from 'react';
import { display, value } from '../utils/fields.js';

export default function RequestList({ service }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    loadRequests();
  }, [filter]);

  const loadRequests = async () => {
    try {
      setLoading(true);
      setError(null);
      const filters = filter ? { state: filter } : {};
      const data = await service.getRequests(filters);
      setRequests(data);
    } catch (err) {
      setError('Failed to load requests: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const getStateBadgeClass = (state) => {
    switch (display(state).toLowerCase()) {
      case 'submitted': return 'badge-info';
      case 'pending_approval': return 'badge-warning';
      case 'approved': return 'badge-success';
      case 'rejected': return 'badge-danger';
      case 'fulfilled': return 'badge-success';
      case 'cancelled': return 'badge-secondary';
      default: return 'badge-secondary';
    }
  };

  const getUrgencyBadgeClass = (urgency) => {
    switch (display(urgency).toLowerCase()) {
      case 'low': return 'badge-secondary';
      case 'medium': return 'badge-info';
      case 'high': return 'badge-warning';
      case 'critical': return 'badge-danger';
      default: return 'badge-secondary';
    }
  };

  const formatDate = (dateField) => {
    const dateValue = display(dateField);
    if (!dateValue) return '-';
    try {
      return new Date(dateValue).toLocaleDateString();
    } catch {
      return dateValue;
    }
  };

  if (loading) {
    return <div className="loading">Loading your requests...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div>
      <div className="card-header">
        <h1 className="card-title">My Accessory Requests</h1>
        <p>Track the status of your accessory requests</p>
      </div>

      {/* Filter */}
      <div className="card">
        <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
          <label className="form-label" style={{margin: 0}}>Filter by Status:</label>
          <select 
            className="form-control" 
            style={{width: 'auto'}}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">All Requests</option>
            <option value="draft">Draft</option>
            <option value="submitted">Submitted</option>
            <option value="pending_approval">Pending Approval</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="fulfilled">Fulfilled</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Requests List */}
      {requests.length === 0 ? (
        <div className="empty-state">
          <h3>No requests found</h3>
          <p>{filter ? 'No requests match the selected filter.' : 'You haven\'t made any accessory requests yet.'}</p>
        </div>
      ) : (
        <div className="grid">
          {requests.map(request => (
            <div key={value(request.sys_id)} className="card">
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem'}}>
                <div>
                  <h4 style={{margin: '0 0 0.25rem 0'}}>{display(request.number)}</h4>
                  <p style={{color: '#6c757d', margin: 0, fontSize: '0.9rem'}}>
                    Requested: {formatDate(request.sys_created_on)}
                  </p>
                </div>
                <div style={{textAlign: 'right'}}>
                  <span className={`badge ${getStateBadgeClass(request.state)}`} style={{marginBottom: '0.25rem', display: 'block'}}>
                    {display(request.state).replace('_', ' ')}
                  </span>
                  <span className={`badge ${getUrgencyBadgeClass(request.urgency)}`}>
                    {display(request.urgency)} priority
                  </span>
                </div>
              </div>

              <div style={{marginBottom: '1rem'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                  <span style={{fontWeight: '500'}}>Accessory:</span>
                  <span>{display(request.accessory)}</span>
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                  <span style={{fontWeight: '500'}}>Quantity:</span>
                  <span>{display(request.quantity_requested)}</span>
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                  <span style={{fontWeight: '500'}}>Requested By:</span>
                  <span>{display(request.requested_by)}</span>
                </div>
              </div>

              {display(request.business_justification) && (
                <div style={{marginBottom: '1rem'}}>
                  <h5 style={{marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600'}}>Business Justification:</h5>
                  <p style={{fontSize: '0.85rem', lineHeight: '1.4', color: '#495057'}}>
                    {display(request.business_justification)}
                  </p>
                </div>
              )}

              {/* Additional status information */}
              {display(request.state) === 'Approved' && display(request.approved_by) && (
                <div style={{backgroundColor: '#d4edda', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem'}}>
                  <p style={{margin: 0, fontSize: '0.85rem', color: '#155724'}}>
                    <strong>Approved</strong> by {display(request.approved_by)} on {formatDate(request.approved_on)}
                  </p>
                </div>
              )}

              {display(request.state) === 'Rejected' && display(request.rejected_reason) && (
                <div style={{backgroundColor: '#f8d7da', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem'}}>
                  <p style={{margin: 0, fontSize: '0.85rem', color: '#721c24'}}>
                    <strong>Rejected:</strong> {display(request.rejected_reason)}
                  </p>
                </div>
              )}

              {display(request.state) === 'Fulfilled' && display(request.fulfilled_on) && (
                <div style={{backgroundColor: '#d4edda', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem'}}>
                  <p style={{margin: 0, fontSize: '0.85rem', color: '#155724'}}>
                    <strong>Fulfilled</strong> on {formatDate(request.fulfilled_on)}
                  </p>
                </div>
              )}

              {display(request.comments) && (
                <div style={{marginTop: '1rem', borderTop: '1px solid #e9ecef', paddingTop: '0.75rem'}}>
                  <h5 style={{marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600'}}>Comments:</h5>
                  <p style={{fontSize: '0.85rem', lineHeight: '1.4', color: '#495057', margin: 0}}>
                    {display(request.comments)}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}