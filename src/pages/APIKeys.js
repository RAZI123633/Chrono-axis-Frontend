import React from 'react';

const APIKeys = () => {
  return (
    <div className="animate-page" style={{ color: '#f8fafc' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-0.05em', marginBottom: '0.5rem' }}>API Credentials</h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>Provision custom connection tokens for secure multi-client systems integration.</p>
      </header>
      <div className="stagger-container" style={gridStyle}>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Active Bearer Tokens</h3><p style={cardBodyStyle}>Inspect security access levels, total generation dates, and custom tags.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Usage Constraints</h3><p style={cardBodyStyle}>Establish requests-per-minute ceiling limitations across separate endpoints.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Key Rotation</h3><p style={cardBodyStyle}>Enforce automatic secret renewal cycles to fortify structural system protocols.</p></div>
      </div>
    </div>
  );
};

const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' };
const cardStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '1.5rem' };
const cardTitleStyle = { fontSize: '1.25rem', color: '#38bdf8', margin: '0 0 0.5rem 0' };
const cardBodyStyle = { color: '#94a3b8', margin: 0, fontSize: '0.95rem', lineHeight: '1.5' };

export default APIKeys;