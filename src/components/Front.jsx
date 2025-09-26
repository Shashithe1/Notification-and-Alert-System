import React, { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Front() {
  const [sentCount, setSentCount] = useState(1247);
  const [queueCount, setQueueCount] = useState(89);
  const [alertCount, setAlertCount] = useState(12);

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

  const navigate = useNavigate();

  const handleSubmit = () => {
    navigate("/user-selection");
  };

  return (
    <>
      <style jsx>{`
        .hero-section {
          background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #4f46e5 100%);
          color: white;
          padding: 128px 16px;
          text-align: center;
        }

        .hero-title {
          font-size: 96px;
          font-weight: 800;
          margin-bottom: 16px;
          line-height: 1.1;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 48px;
          }
        }

        .hero-subtitle {
          font-size: 20px;
          opacity: 0.9;
          margin-bottom: 32px;
        }

        .hero-stats {
          display: flex;
          justify-content: center;
          gap: 32px;
          margin-top: 48px;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .hero-stats {
            gap: 16px;
          }
        }

        .hero-stat-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(12px);
          border-radius: 12px;
          padding: 24px;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .hero-stat-number {
          font-size: 48px;
          font-weight: bold;
        }

        .hero-stat-label {
          font-size: 14px;
          opacity: 0.8;
        }

        .alert-number {
          color: #fca5a5;
        }

        .features-section {
          padding: 80px 16px;
          background: #f8fafc;
        }

        .features-container {
          max-width: 1152px;
          margin: 0 auto;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 32px;
        }

        .feature-card {
          background: white;
          padding: 32px;
          border-radius: 16px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid rgba(226, 232, 240, 0.5);
        }

        .feature-icon {
          width: 64px;
          height: 64px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          color: white;
        }

        .feature-icon.red {
          background: linear-gradient(135deg, #f87171, #fb923c);
        }

        .feature-icon.purple {
          background: linear-gradient(135deg, #a78bfa, #8b5cf6);
        }

        .feature-icon.teal {
          background: linear-gradient(135deg, #4ade80, #10b981);
        }

        .feature-title {
          font-size: 20px;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 12px;
        }

        .feature-description {
          color: #64748b;
          line-height: 1.6;
        }

        .activity-section {
          padding: 80px 16px;
        }

        .activity-container {
          max-width: 768px;
          margin: 0 auto;
        }

        .activity-title {
          font-size: 48px;
          font-weight: bold;
          text-align: center;
          color: #1e293b;
          margin-bottom: 48px;
        }

        .activity-feed {
          background: white;
          border-radius: 16px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          border: 1px solid rgba(226, 232, 240, 0.5);
          overflow: hidden;
        }

        .activity-header {
          background: #f8fafc;
          padding: 16px 24px;
          border-bottom: 1px solid rgba(226, 232, 240, 0.5);
        }

        .activity-status {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .activity-status-dot {
          width: 12px;
          height: 12px;
          background: #22c55e;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .activity-status-text {
          font-weight: 500;
          color: #374151;
        }

        .activity-timestamp {
          font-size: 14px;
          color: #64748b;
        }

        .activity-content {
          padding: 24px;
        }

        .activity-items {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .activity-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px;
          border-radius: 8px;
        }

        .activity-item.blue {
          background: #eff6ff;
        }

        .activity-item.green {
          background: #f0fdf4;
        }

        .activity-item.orange {
          background: #fff7ed;
        }

        .activity-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .activity-dot.blue {
          background: #3b82f6;
        }

        .activity-dot.green {
          background: #22c55e;
        }

        .activity-dot.orange {
          background: #f97316;
        }

        .activity-item-content {
          flex: 1;
        }

        .activity-item-title {
          font-weight: 500;
          color: #1e293b;
        }

        .activity-item-subtitle {
          font-size: 14px;
          color: #64748b;
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">NotifyHub</h1>
        <p className="hero-subtitle">Professional notification service with real-time monitoring</p>
        
        {/* Live Stats Display */}
        <div className="hero-stats">
          <div className="hero-stat-card">
            <div className="hero-stat-number">{sentCount.toLocaleString()}</div>
            <div className="hero-stat-label">Notifications Sent</div>
          </div>
          <div className="hero-stat-card">
            <div className="hero-stat-number">{queueCount}</div>
            <div className="hero-stat-label">In Queue</div>
          </div>
          <div className="hero-stat-card">
            <div className="hero-stat-number alert-number">{alertCount}</div>
            <div className="hero-stat-label">Active Alerts</div>
          </div>
        </div>
        <button style={{marginTop:"10px",paddingLeft:"20px",paddingRight:"20px" }} onClick={handleSubmit}>Get Started</button>
      </section>

      {/* Features Section */}
      <section className="features-section" id='features'>
        <div className="features-container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon red">
                <Bell size={28} />
              </div>
              <h3 className="feature-title">Real-time Delivery</h3>
              <p className="feature-description">
                Instant notification delivery with real-time status tracking and delivery confirmations.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon purple">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2"/>
                  <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2"/>
                  <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="feature-title">Scheduled Campaigns</h3>
              <p className="feature-description">
                Plan and schedule notification campaigns with advanced targeting and timing options.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon teal">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
                </svg>
              </div>
              <h3 className="feature-title">Analytics Dashboard</h3>
              <p className="feature-description">
                Comprehensive analytics with engagement metrics, delivery rates, and performance insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Activity Feed */}
      <section className="activity-section">
        <div className="activity-container">
          <h2 className="activity-title">Live Activity Feed</h2>
          <div className="activity-feed">
            <div className="activity-header">
              <div className="activity-status">
                <div className="activity-status-dot"></div>
                <span className="activity-status-text">System Status: Online</span>
                <span className="activity-timestamp">• Last updated: Just now</span>
              </div>
            </div>
            <div className="activity-content">
              <div className="activity-items">
                <div className="activity-item blue">
                  <div className="activity-dot blue"></div>
                  <div className="activity-item-content">
                    <div className="activity-item-title">Campaign "Summer Sale" initiated</div>
                    <div className="activity-item-subtitle">Targeting 15,247 users • 2 minutes ago</div>
                  </div>
                </div>
                <div className="activity-item green">
                  <div className="activity-dot green"></div>
                  <div className="activity-item-content">
                    <div className="activity-item-title">Batch delivery completed</div>
                    <div className="activity-item-subtitle">1,247 notifications sent successfully • 5 minutes ago</div>
                  </div>
                </div>
                <div className="activity-item orange">
                  <div className="activity-dot orange"></div>
                  <div className="activity-item-content">
                    <div className="activity-item-title">High queue volume detected</div>
                    <div className="activity-item-subtitle">Processing {queueCount} pending notifications • 8 minutes ago</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}