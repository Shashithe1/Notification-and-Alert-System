import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit2, 
  Archive, 
  Bell, 
  Clock, 
  Users, 
  User, 
  Building2, 
  AlertTriangle, 
  Info, 
  AlertCircle,
  X,
  Eye,
  EyeOff,
  Filter,
  Search,
  Calendar,
  Settings
} from 'lucide-react';

export default function UserSelection() {
  const [userRole, setUserRole] = useState('admin'); // 'admin' or 'user'
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showCreateAlert, setShowCreateAlert] = useState(false);
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      title: 'System Maintenance Window',
      message: 'Scheduled maintenance from 2:00 AM - 4:00 AM EST. Services may be temporarily unavailable.',
      severity: 'Warning',
      deliveryType: 'In-App',
      visibility: 'Entire Organization',
      startTime: new Date(Date.now() - 86400000),
      expiryTime: new Date(Date.now() + 86400000),
      status: 'active',
      reminderEnabled: true,
      createdBy: 'Admin',
      snoozedUsers: ['user1', 'user2'],
      readUsers: ['user3', 'user4', 'user5']
    },
    {
      id: 2,
      title: 'Security Update Required',
      message: 'Please update your password and enable 2FA by end of week.',
      severity: 'Critical',
      deliveryType: 'In-App',
      visibility: 'Engineering Team',
      startTime: new Date(Date.now() - 172800000),
      expiryTime: new Date(Date.now() + 259200000),
      status: 'active',
      reminderEnabled: true,
      createdBy: 'Security Team',
      snoozedUsers: [],
      readUsers: ['user1']
    },
    {
      id: 3,
      title: 'New Feature Launch',
      message: 'Check out our new dashboard analytics feature now available!',
      severity: 'Info',
      deliveryType: 'In-App',
      visibility: 'Marketing Team',
      startTime: new Date(Date.now() - 43200000),
      expiryTime: new Date(Date.now() + 604800000),
      status: 'active',
      reminderEnabled: false,
      createdBy: 'Product Team',
      snoozedUsers: ['user2'],
      readUsers: ['user1', 'user3']
    }
  ]);
  
  const [userAlerts, setUserAlerts] = useState([
    { ...alerts[0], isRead: false, isSnoozed: false, lastReminder: new Date() },
    { ...alerts[1], isRead: true, isSnoozed: false, lastReminder: new Date(Date.now() - 7200000) },
    { ...alerts[2], isRead: false, isSnoozed: true, snoozeUntil: new Date(Date.now() + 86400000) }
  ]);

  const [newAlert, setNewAlert] = useState({
    title: '',
    message: '',
    severity: 'Info',
    deliveryType: 'In-App',
    visibility: 'Entire Organization',
    specificTeams: [],
    specificUsers: [],
    startTime: '',
    expiryTime: '',
    reminderEnabled: true
  });

  const [filters, setFilters] = useState({
    severity: 'all',
    status: 'all',
    visibility: 'all'
  });

  const teams = ['Engineering', 'Marketing', 'Sales', 'Support', 'Product', 'Design'];
  const users = ['john.doe', 'jane.smith', 'mike.wilson', 'sarah.jones', 'alex.brown'];

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'Critical': return <AlertTriangle size={16} />;
      case 'Warning': return <AlertCircle size={16} />;
      case 'Info': return <Info size={16} />;
      default: return <Info size={16} />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical': return '#dc2626';
      case 'Warning': return '#f59e0b';
      case 'Info': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  const handleCreateAlert = () => {
    const alert = {
      id: alerts.length + 1,
      ...newAlert,
      startTime: new Date(newAlert.startTime || Date.now()),
      expiryTime: new Date(newAlert.expiryTime || Date.now() + 86400000),
      status: 'active',
      createdBy: 'Current Admin',
      snoozedUsers: [],
      readUsers: []
    };
    setAlerts([...alerts, alert]);
    setNewAlert({
      title: '',
      message: '',
      severity: 'Info',
      deliveryType: 'In-App',
      visibility: 'Entire Organization',
      specificTeams: [],
      specificUsers: [],
      startTime: '',
      expiryTime: '',
      reminderEnabled: true
    });
    setShowCreateAlert(false);
  };

  const handleSnoozeAlert = (alertId) => {
    setUserAlerts(userAlerts.map(alert => 
      alert.id === alertId 
        ? { ...alert, isSnoozed: true, snoozeUntil: new Date(Date.now() + 86400000) }
        : alert
    ));
  };

  const handleMarkAsRead = (alertId) => {
    setUserAlerts(userAlerts.map(alert => 
      alert.id === alertId 
        ? { ...alert, isRead: !alert.isRead }
        : alert
    ));
  };

  const filteredAlerts = alerts.filter(alert => {
    if (filters.severity !== 'all' && alert.severity !== filters.severity) return false;
    if (filters.status !== 'all') {
      const isActive = new Date() < new Date(alert.expiryTime);
      if (filters.status === 'active' && !isActive) return false;
      if (filters.status === 'expired' && isActive) return false;
    }
    if (filters.visibility !== 'all' && alert.visibility !== filters.visibility) return false;
    return true;
  });

  return (
    <>
      <style jsx>{`
        .alert-system {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .header {
          display: flex;
          justify-content: between;
          align-items: center;
          margin-bottom: 30px;
          padding: 20px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .role-switcher {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        .role-btn {
          padding: 8px 16px;
          border: 2px solid #e5e7eb;
          background: white;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.2s;
        }

        .role-btn.active {
          border-color: #3b82f6;
          background: #eff6ff;
          color: #3b82f6;
        }

        .tab-nav {
          display: flex;
          gap: 20px;
          margin-bottom: 20px;
          border-bottom: 1px solid #e5e7eb;
        }

        .tab-btn {
          padding: 12px 16px;
          border: none;
          background: none;
          font-weight: 500;
          color: #6b7280;
          cursor: pointer;
          border-bottom: 3px solid transparent;
          transition: all 0.2s;
        }

        .tab-btn.active {
          color: #3b82f6;
          border-bottom-color: #3b82f6;
        }

        .create-alert-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .create-alert-btn:hover {
          background: #2563eb;
        }

        .filters {
          display: flex;
          gap: 15px;
          padding: 20px;
          background: white;
          border-radius: 12px;
          margin-bottom: 20px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          flex-wrap: wrap;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .filter-label {
          font-size: 12px;
          font-weight: 500;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .filter-select {
          padding: 8px 12px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          background: white;
          min-width: 120px;
        }

        .alerts-grid {
          display: grid;
          gap: 20px;
        }

        .alert-card {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          border-left: 4px solid;
          transition: all 0.2s;
        }

        .alert-card:hover {
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .alert-card.critical {
          border-left-color: #dc2626;
        }

        .alert-card.warning {
          border-left-color: #f59e0b;
        }

        .alert-card.info {
          border-left-color: #3b82f6;
        }

        .alert-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 12px;
        }

        .alert-title {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 4px;
        }

        .alert-severity {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
          text-transform: uppercase;
        }

        .alert-severity.critical {
          background: #fef2f2;
          color: #dc2626;
        }

        .alert-severity.warning {
          background: #fffbeb;
          color: #f59e0b;
        }

        .alert-severity.info {
          background: #eff6ff;
          color: #3b82f6;
        }

        .alert-message {
          color: #4b5563;
          line-height: 1.5;
          margin-bottom: 16px;
        }

        .alert-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 16px;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          color: #6b7280;
        }

        .alert-actions {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          border: 1px solid #d1d5db;
          background: white;
          border-radius: 6px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .action-btn:hover {
          background: #f9fafb;
        }

        .action-btn.primary {
          background: #3b82f6;
          color: white;
          border-color: #3b82f6;
        }

        .action-btn.primary:hover {
          background: #2563eb;
        }

        .action-btn.danger {
          background: #dc2626;
          color: white;
          border-color: #dc2626;
        }

        .action-btn.success {
          background: #059669;
          color: white;
          border-color: #059669;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal {
          background: white;
          border-radius: 12px;
          padding: 24px;
          max-width: 600px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e5e7eb;
        }

        .modal-title {
          font-size: 20px;
          font-weight: 600;
          color: #111827;
        }

        .close-btn {
          background: none;
          border: none;
          color: #6b7280;
          cursor: pointer;
          padding: 4px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-label {
          display: block;
          font-weight: 500;
          color: #374151;
          margin-bottom: 6px;
        }

        .form-input {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 14px;
        }

        .form-textarea {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 14px;
          min-height: 80px;
          resize: vertical;
        }

        .form-select {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 14px;
          background: white;
        }

        .checkbox-group {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 8px;
        }

        .form-actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          margin-top: 24px;
          padding-top: 16px;
          border-top: 1px solid #e5e7eb;
        }

        .btn-cancel {
          padding: 10px 20px;
          border: 1px solid #d1d5db;
          background: white;
          color: #374151;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 500;
        }

        .btn-submit {
          padding: 10px 20px;
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 500;
        }

        .user-alert-card {
          position: relative;
        }

        .unread-indicator {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 12px;
          height: 12px;
          background: #3b82f6;
          border-radius: 50%;
        }

        .snoozed-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .snoozed-label {
          background: #6b7280;
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .alert-system {
            padding: 10px;
          }
          
          .filters {
            flex-direction: column;
          }
          
          .alert-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }
          
          .alert-actions {
            justify-content: flex-start;
          }
        }
      `}</style>

      <div className="alert-system">
        {/* Role Switcher for Demo */}
        <div className="role-switcher">
          <button 
            className={`role-btn ${userRole === 'admin' ? 'active' : ''}`}
            onClick={() => setUserRole('admin')}
          >
            Admin View
          </button>
          <button 
            className={`role-btn ${userRole === 'user' ? 'active' : ''}`}
            onClick={() => setUserRole('user')}
          >
            End User View
          </button>
        </div>

        {/* Header */}
        <div className="header">
          <div>
            <h1>Alert Management System</h1>
            <p style={{color: '#6b7280', marginTop: '4px'}}>
              {userRole === 'admin' ? 'Manage and monitor organizational alerts' : 'View and manage your notifications'}
            </p>
          </div>
          {userRole === 'admin' && (
            <button className="create-alert-btn" onClick={() => setShowCreateAlert(true)}>
              <Plus size={16} />
              Create Alert
            </button>
          )}
        </div>

        {/* Admin View */}
        {userRole === 'admin' && (
          <>
            {/* Filters */}
            <div className="filters">
              <div className="filter-group">
                <label className="filter-label">Severity</label>
                <select 
                  className="filter-select"
                  value={filters.severity}
                  onChange={(e) => setFilters({...filters, severity: e.target.value})}
                >
                  <option value="all">All Severities</option>
                  <option value="Critical">Critical</option>
                  <option value="Warning">Warning</option>
                  <option value="Info">Info</option>
                </select>
              </div>
              <div className="filter-group">
                <label className="filter-label">Status</label>
                <select 
                  className="filter-select"
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="expired">Expired</option>
                </select>
              </div>
              <div className="filter-group">
                <label className="filter-label">Visibility</label>
                <select 
                  className="filter-select"
                  value={filters.visibility}
                  onChange={(e) => setFilters({...filters, visibility: e.target.value})}
                >
                  <option value="all">All Audiences</option>
                  <option value="Entire Organization">Organization</option>
                  <option value="Engineering Team">Engineering</option>
                  <option value="Marketing Team">Marketing</option>
                </select>
              </div>
            </div>

            {/* Admin Alerts Grid */}
            <div className="alerts-grid">
              {filteredAlerts.map(alert => (
                <div key={alert.id} className={`alert-card ${alert.severity.toLowerCase()}`}>
                  <div className="alert-header">
                    <div>
                      <div className="alert-title">{alert.title}</div>
                      <span className={`alert-severity ${alert.severity.toLowerCase()}`}>
                        {getSeverityIcon(alert.severity)}
                        {alert.severity}
                      </span>
                    </div>
                  </div>
                  
                  <div className="alert-message">{alert.message}</div>
                  
                  <div className="alert-meta">
                    <div className="meta-item">
                      <Users size={14} />
                      {alert.visibility}
                    </div>
                    <div className="meta-item">
                      <Calendar size={14} />
                      Expires: {new Date(alert.expiryTime).toLocaleDateString()}
                    </div>
                    <div className="meta-item">
                      <Clock size={14} />
                      Reminders: {alert.reminderEnabled ? 'Enabled' : 'Disabled'}
                    </div>
                  </div>

                  <div className="alert-meta">
                    <div className="meta-item" style={{color: '#059669'}}>
                      Read by {alert.readUsers.length} users
                    </div>
                    <div className="meta-item" style={{color: '#f59e0b'}}>
                      Snoozed by {alert.snoozedUsers.length} users
                    </div>
                  </div>
                  
                  <div className="alert-actions">
                    <button className="action-btn">
                      <Edit2 size={14} />
                      Edit
                    </button>
                    <button className="action-btn">
                      <Archive size={14} />
                      Archive
                    </button>
                    <button className="action-btn">
                      <Settings size={14} />
                      Configure
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* End User View */}
        {userRole === 'user' && (
          <>
            {/* Tab Navigation */}
            <div className="tab-nav">
              <button 
                className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveTab('dashboard')}
              >
                Active Alerts
              </button>
              <button 
                className={`tab-btn ${activeTab === 'snoozed' ? 'active' : ''}`}
                onClick={() => setActiveTab('snoozed')}
              >
                Snoozed Alerts
              </button>
            </div>

            {/* User Alerts */}
            <div className="alerts-grid">
              {userAlerts
                .filter(alert => activeTab === 'dashboard' ? !alert.isSnoozed : alert.isSnoozed)
                .map(alert => (
                <div key={alert.id} className={`alert-card user-alert-card ${alert.severity.toLowerCase()}`}>
                  {!alert.isRead && !alert.isSnoozed && (
                    <div className="unread-indicator"></div>
                  )}
                  
                  {alert.isSnoozed && (
                    <div className="snoozed-overlay">
                      <div className="snoozed-label">
                        Snoozed until tomorrow
                      </div>
                    </div>
                  )}
                  
                  <div className="alert-header">
                    <div>
                      <div className="alert-title">{alert.title}</div>
                      <span className={`alert-severity ${alert.severity.toLowerCase()}`}>
                        {getSeverityIcon(alert.severity)}
                        {alert.severity}
                      </span>
                    </div>
                  </div>
                  
                  <div className="alert-message">{alert.message}</div>
                  
                  <div className="alert-meta">
                    <div className="meta-item">
                      <Clock size={14} />
                      Last reminder: {alert.lastReminder.toLocaleTimeString()}
                    </div>
                    <div className="meta-item">
                      <Calendar size={14} />
                      Expires: {new Date(alert.expiryTime).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <div className="alert-actions">
                    <button 
                      className={`action-btn ${alert.isRead ? '' : 'primary'}`}
                      onClick={() => handleMarkAsRead(alert.id)}
                    >
                      {alert.isRead ? <EyeOff size={14} /> : <Eye size={14} />}
                      {alert.isRead ? 'Mark Unread' : 'Mark as Read'}
                    </button>
                    {!alert.isSnoozed && (
                      <button 
                        className="action-btn"
                        onClick={() => handleSnoozeAlert(alert.id)}
                      >
                        <Clock size={14} />
                        Snooze for Day
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Create Alert Modal */}
        {showCreateAlert && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2 className="modal-title">Create New Alert</h2>
                <button className="close-btn" onClick={() => setShowCreateAlert(false)}>
                  <X size={20} />
                </button>
              </div>

              <div className="form-group">
                <label className="form-label">Title *</label>
                <input
                  className="form-input"
                  value={newAlert.title}
                  onChange={(e) => setNewAlert({...newAlert, title: e.target.value})}
                  placeholder="Enter alert title"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message *</label>
                <textarea
                  className="form-textarea"
                  value={newAlert.message}
                  onChange={(e) => setNewAlert({...newAlert, message: e.target.value})}
                  placeholder="Enter alert message"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Severity</label>
                <select
                  className="form-select"
                  value={newAlert.severity}
                  onChange={(e) => setNewAlert({...newAlert, severity: e.target.value})}
                >
                  <option value="Info">Info</option>
                  <option value="Warning">Warning</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Visibility</label>
                <select
                  className="form-select"
                  value={newAlert.visibility}
                  onChange={(e) => setNewAlert({...newAlert, visibility: e.target.value})}
                >
                  <option value="Entire Organization">Entire Organization</option>
                  <option value="Engineering Team">Engineering Team</option>
                  <option value="Marketing Team">Marketing Team</option>
                  <option value="Sales Team">Sales Team</option>
                  <option value="Support Team">Support Team</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Start Time</label>
                <input
                  className="form-input"
                  type="datetime-local"
                  value={newAlert.startTime}
                  onChange={(e) => setNewAlert({...newAlert, startTime: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Expiry Time</label>
                <input
                  className="form-input"
                  type="datetime-local"
                  value={newAlert.expiryTime}
                  onChange={(e) => setNewAlert({...newAlert, expiryTime: e.target.value})}
                />
              </div>

              <div className="form-group">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="reminders"
                    checked={newAlert.reminderEnabled}
                    onChange={(e) => setNewAlert({...newAlert, reminderEnabled: e.target.checked})}
                  />
                  <label htmlFor="reminders">Enable reminders (every 2 hours)</label>
                </div>
              </div>

              <div className="form-actions">
                <button className="btn-cancel" onClick={() => setShowCreateAlert(false)}>
                  Cancel
                </button>
                <button className="btn-submit" onClick={handleCreateAlert}>
                  Create Alert
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}