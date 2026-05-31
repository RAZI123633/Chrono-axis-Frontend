import React from 'react';

const ModelTraining = () => {
  return (
    <div className="animate-page" style={{ color: '#f8fafc' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-0.05em', marginBottom: '0.5rem' }}>Model Training</h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>Start new AI training jobs, monitor active epochs, and track deep loss metrics.</p>
      </header>
      <div className="stagger-container" style={gridStyle}>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Training Jobs</h3><p style={cardBodyStyle}>Launch optimization algorithms and assign heavy computational cloud resources.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Epoch Monitoring</h3><p style={cardBodyStyle}>Watch validation accuracy metrics step-by-step in native runtime.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Loss Functions</h3><p style={cardBodyStyle}>Analyze convergence patterns and configure automatic threshold triggers.</p></div>
      </div>
    </div>
  );
};

const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' };
const cardStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '1.5rem' };
const cardTitleStyle = { fontSize: '1.25rem', color: '#38bdf8', margin: '0 0 0.5rem 0' };
const cardBodyStyle = { color: '#94a3b8', margin: 0, fontSize: '0.95rem', lineHeight: '1.5' };

export default ModelTraining;