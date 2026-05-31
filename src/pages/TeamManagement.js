import React from 'react';

const TeamManagement = () => {
  return (
    <div className="animate-page" style={{ color: '#f8fafc' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-0.05em', marginBottom: '0.5rem' }}>Workspace Access</h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>Delegate access permissions, map organizational units, and invite engineers.</p>
      </header>
      <div className="stagger-container" style={gridStyle}>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Active Roster</h3><p style={cardBodyStyle}>Configure developer seats, track platform states, and manage accounts.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>RBAC Matrix</h3><p style={cardBodyStyle}>Define granular Role-Based Access Control privileges for deployment safety.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Activity Trails</h3><p style={cardBodyStyle}>Audit mutations to configurations made by workspace participants.</p></div>
      </div>
    </div>
  );
};

const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' };
const cardStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '1.5rem' };
const cardTitleStyle = { fontSize: '1.25rem', color: '#38bdf8', margin: '0 0 0.5rem 0' };
const cardBodyStyle = { color: '#94a3b8', margin: 0, fontSize: '0.95rem', lineHeight: '1.5' };

export default TeamManagement;