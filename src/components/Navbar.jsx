import React, { useState, useEffect } from 'react';
import { Menu, X, Settings, AlertTriangle } from 'lucide-react';

export default function NotificationNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [sentCount, setSentCount] = useState(1247);
  const [queueCount, setQueueCount] = useState(89);
  const [alertCount, setAlertCount] = useState(12);
  const [activeLink, setActiveLink] = useState('Dashboard');

  // Simulate real-time counter updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSentCount(prev => prev + Math.floor(Math.random() * 5));
      setQueueCount(prev => Math.max(0, prev + Math.floor(Math.random() * 3) - 1));
      
      if (Math.random() > 0.8) {
        setAlertCount(prev => prev + Math.floor(Math.random() * 2));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { name: 'Dashboard', href: '#' },
    { name: 'Features', href: '#features' },
    { name: 'Analytics', href: '#' },
    { name: 'Templates', href: '#' },
    { name: 'Alerts', href: '#', badge: alertCount },
    { name: 'Settings', href: '#' }
  ];

  const handleEmergencyBroadcast = () => {
    alert('Emergency broadcast initiated!');
  };

  return (
    <>
      <style jsx>{`
        .navbar {
          top: 0;
          width: 100%;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(226, 232, 240, 0.5);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          z-index: 50;
          transition: all 0.3s ease;
        }

        .navbar-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .navbar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 72px;
        }

        .logo-link {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: inherit;
        }

        .logo-icon {
          width: 44px;
          height: 44px;
          background: linear-gradient(135deg, #f87171, #fb923c);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .logo-pulse {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pulse-dot {
          width: 20px;
          height: 20px;
          background: white;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .logo-text {
          font-size: 24px;
          font-weight: bold;
          color: #1e293b;
          line-height: 1.2;
        }

        .logo-subtitle {
          font-size: 12px;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 500;
          margin-top: -2px;
        }

        .desktop-nav {
          display: none;
          align-items: center;
          gap: 32px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        @media (min-width: 768px) {
          .desktop-nav {
            display: flex;
          }
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-radius: 8px;
          font-weight: 500;
          font-size: 14px;
          transition: all 0.3s ease;
          text-decoration: none;
          color: #64748b;
        }

        .nav-link:hover {
          transform: translateY(-2px);
          color: #ef4444;
          background: #fef2f2;
        }

        .nav-link.active {
          color: #ef4444;
          background: #fef2f2;
        }

        .nav-badge {
          background: linear-gradient(to right, #f87171, #fb923c);
          color: white;
          font-size: 12px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 9999px;
          animation: bounce 1s infinite;
        }

        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% { transform: translateY(0); }
          40%, 43% { transform: translateY(-8px); }
          70% { transform: translateY(-4px); }
          90% { transform: translateY(-2px); }
        }

        .right-actions {
          display: none;
          align-items: center;
          gap: 16px;
        }

        @media (min-width: 768px) {
          .right-actions {
            display: flex;
          }
        }

        .stats-container {
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(255, 255, 255, 0.7);
          border: 1px solid rgba(226, 232, 240, 0.5);
          border-radius: 12px;
          padding: 10px 16px;
          backdrop-filter: blur(12px);
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          font-size: 18px;
          font-weight: bold;
          color: #1e293b;
        }

        .stat-label {
          font-size: 12px;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 500;
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          background: #f0fdf4;
          border-radius: 9999px;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          background: #22c55e;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        .status-text {
          font-size: 14px;
          font-weight: 500;
          color: #15803d;
        }

        .settings-btn {
          padding: 10px;
          color: #64748b;
          background: transparent;
          border: none;
          border-radius: 8px;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .settings-btn:hover {
          color: #6366f1;
          background: #eef2ff;
          transform: translateY(-2px);
        }

        .emergency-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(to right, #ef4444, #dc2626);
          color: white;
          padding: 10px 20px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 14px;
          border: none;
          box-shadow: 0 4px 14px rgba(239, 68, 68, 0.25);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .emergency-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(239, 68, 68, 0.25);
        }

        .mobile-toggle {
          display: block;
          padding: 8px;
          color: #64748b;
          background: transparent;
          border: none;
          border-radius: 8px;
          transition: background 0.3s ease;
          cursor: pointer;
        }

        .mobile-toggle:hover {
          background: #f1f5f9;
        }

        @media (min-width: 768px) {
          .mobile-toggle {
            display: none;
          }
        }

        .mobile-menu {
          display: block;
          transition: all 0.3s ease;
          overflow: hidden;
        }

        @media (min-width: 768px) {
          .mobile-menu {
            display: none;
          }
        }

        .mobile-menu.open {
          max-height: 100vh;
          opacity: 1;
        }

        .mobile-menu.closed {
          max-height: 0;
          opacity: 0;
        }

        .mobile-menu-content {
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(12px);
          border-top: 1px solid rgba(226, 232, 240, 0.5);
          padding: 24px 16px;
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid rgba(226, 232, 240, 0.5);
          color: #64748b;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .mobile-nav-link:hover {
          color: #ef4444;
        }

        .mobile-nav-link.active {
          color: #ef4444;
        }

        .mobile-actions {
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid rgba(226, 232, 240, 0.5);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mobile-emergency-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: linear-gradient(to right, #ef4444, #dc2626);
          color: white;
          padding: 12px 20px;
          border-radius: 8px;
          font-weight: 600;
          border: none;
          box-shadow: 0 4px 14px rgba(239, 68, 68, 0.25);
          cursor: pointer;
        }

        .page-padding {
          padding-top: 72px;
        }
      `}</style>

      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-content">
            {/* Logo */}
            <a href="#" className="logo-link">
              <div className="logo-icon">
                <div className="logo-pulse">
                  <div className="pulse-dot"></div>
                </div>
              </div>
              <div>
                <div className="logo-text">NotifyHub</div>
                <div className="logo-subtitle">Notification Service</div>
              </div>
            </a>

            {/* Desktop Navigation */}
            <ul className="desktop-nav">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className={`nav-link ${activeLink === item.name ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveLink(item.name);
                    }}
                  >
                    {item.name}
                    {item.badge && (
                      <span className="nav-badge">
                        {item.badge}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* Right Actions */}
            <div className="right-actions">
              {/* Real-time Stats */}
              <div className="stats-container">
                <div className="stat-item">
                  <div className="stat-number">{sentCount.toLocaleString()}</div>
                  <div className="stat-label">Sent Today</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">{queueCount}</div>
                  <div className="stat-label">In Queue</div>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="status-indicator">
                <div className="status-dot"></div>
                <span className="status-text">System Online</span>
              </div>

              {/* Settings Button */}
              <button className="settings-btn">
                <Settings size={20} />
              </button>

              {/* Emergency Button */}
              <button onClick={handleEmergencyBroadcast} className="emergency-btn">
                <AlertTriangle size={16} />
                Emergency Broadcast
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="mobile-toggle"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : 'closed'}`}>
          <div className="mobile-menu-content">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`mobile-nav-link ${activeLink === item.name ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveLink(item.name);
                  setIsMobileMenuOpen(false);
                }}
              >
                {item.name}
                {item.badge && (
                  <span className="nav-badge">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
            
            <div className="mobile-actions">
              <div className="status-indicator">
                <div className="status-dot"></div>
                <span className="status-text">System Online</span>
              </div>
              <button onClick={handleEmergencyBroadcast} className="mobile-emergency-btn">
                <AlertTriangle size={16} />
                Emergency Broadcast
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Page padding to account for fixed navbar */}
      <div className="page-padding"></div>
    </>
  );
}