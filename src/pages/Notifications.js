import React from 'react';

const Notifications = () => {
  return (
    <div className="animate-page" style={{ color: '#f8fafc' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-0.05em', marginBottom: '0.5rem' }}>Alert Dispatches</h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>Adjust webhook endpoints, configure priority alert criteria, and view systemic alerts.</p>
      </header>
      <div className="stagger-container" style={gridStyle}>
        <div style={cardStyle}><h3 style={cardTitleStyle}>System Health</h3><p style={cardBodyStyle}>Critical alerts indicating system anomalies or cluster storage bottlenecks.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Job Completion</h3><p style={cardBodyStyle}>Signals highlighting finalized model runs and parameter tuning events.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Webhooks</h3><p style={cardBodyStyle}>Bind Slack, Discord, or tailored secure integration server links.</p></div>
      </div>
    </div>
  );
};

const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' };
const cardStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '1.5rem' };
const cardTitleStyle = { fontSize: '1.25rem', color: '#38bdf8', margin: '0 0 0.5rem 0' };
const cardBodyStyle = { color: '#94a3b8', margin: 0, fontSize: '0.95rem', lineHeight: '1.5' };

export default Notifications;