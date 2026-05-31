import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside style={sidebarStyle}>
      <h2 style={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: '700', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '2rem' }}>
        Core Platform
      </h2>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        
        {/* Core Links */}
        <Link to="/" style={linkStyle}>Dashboard</Link>
        <Link to="/ai-models" style={linkStyle}>AI Model Analytics</Link>
        <Link to="/configuration" style={linkStyle}>Configuration Panel</Link>

        <hr style={{ border: '0', borderTop: '1px solid #334155', width: '100%', margin: '0.75rem 0' }} />
        
        <h2 style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
          Management
        </h2>

        {/* Links pointing to your 9 advanced sub-enclaves */}
        <Link to="/profile" style={linkStyle}>User Profile</Link>
        <Link to="/training" style={linkStyle}>Model Training</Link>
        <Link to="/datasets" style={linkStyle}>Datasets</Link>
        <Link to="/api-keys" style={linkStyle}>API Credentials</Link>
        <Link to="/logs" style={linkStyle}>System Logs</Link>
        <Link to="/billing" style={linkStyle}>Billing & Ledger</Link>
        <Link to="/team" style={linkStyle}>Team Management</Link>
        <Link to="/notifications" style={linkStyle}>Alert Dispatches</Link>
        <Link to="/settings" style={linkStyle}>Global Settings</Link>
        
      </nav>
    </aside>
  );
};

const sidebarStyle = {
  width: '280px',
  backgroundColor: '#0f172a',
  borderRight: '1px solid #1e293b',
  padding: '2.5rem 2rem',
  display: 'flex',
  flexDirection: 'column'
};

const linkStyle = {
  color: '#94a3b8',
  textDecoration: 'none',
  fontSize: '0.95rem',
  fontWeight: '500',
  padding: '4px 0'
};

export default Sidebar;