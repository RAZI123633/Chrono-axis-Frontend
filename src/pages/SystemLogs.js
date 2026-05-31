import React from 'react';

const SystemLogs = () => {
  return (
    <div className="animate-page" style={{ color: '#f8fafc' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-0.05em', marginBottom: '0.5rem' }}>System Logs</h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>Audit live stream platform telemetry, HTTP call events, and stack traces.</p>
      </header>
      <div className="stagger-container" style={gridStyle}>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Event Stream</h3><p style={cardBodyStyle}>Trace infrastructure runtime operations and incoming connections in real time.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Error Intercept</h3><p style={cardBodyStyle}>Capture runtime edge anomalies, database exceptions, and pipeline drops.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Hardware Telemetry</h3><p style={cardBodyStyle}>Log GPU core memory allocation and CPU threshold states under extreme loads.</p></div>
      </div>
    </div>
  );
};

const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' };
const cardStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '1.5rem' };
const cardTitleStyle = { fontSize: '1.25rem', color: '#38bdf8', margin: '0 0 0.5rem 0' };
const cardBodyStyle = { color: '#94a3b8', margin: 0, fontSize: '0.95rem', lineHeight: '1.5' };

export default SystemLogs;