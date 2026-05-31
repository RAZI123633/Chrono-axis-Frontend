import React from 'react';

const Datasets = () => {
  return (
    <div className="animate-page" style={{ color: '#f8fafc' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-0.05em', marginBottom: '0.5rem' }}>Datasets</h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>Upload, structure, and partition your massive model data warehouses.</p>
      </header>
      <div className="stagger-container" style={gridStyle}>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Data Vaults</h3><p style={cardBodyStyle}>Upload raw dataset structures, text packages, and media matrices directly.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Splitting & Folds</h3><p style={cardBodyStyle}>Partition databases safely into strict training, verification, and testing pools.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Augmentation</h3><p style={cardBodyStyle}>Normalize weights, strip invalid records, and inject synthesis parameters.</p></div>
      </div>
    </div>
  );
};

const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' };
const cardStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '1.5rem' };
const cardTitleStyle = { fontSize: '1.25rem', color: '#38bdf8', margin: '0 0 0.5rem 0' };
const cardBodyStyle = { color: '#94a3b8', margin: 0, fontSize: '0.95rem', lineHeight: '1.5' };

export default Datasets;