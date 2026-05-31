import React from 'react';

const UserProfile = () => {
  return (
    <div className="animate-page" style={{ color: '#f8fafc' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-0.05em', marginBottom: '0.5rem' }}>User Profile</h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>Manage your personal details, account security, and workspace preferences.</p>
      </header>
      <div className="stagger-container" style={gridStyle}>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Profile Details</h3><p style={cardBodyStyle}>Update your user avatar, display name, and public email address.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Security Settings</h3><p style={cardBodyStyle}>Change passwords, configure Multi-Factor Authentication (MFA), and audit log sessions.</p></div>
        <div style={cardStyle}><h3 style={cardTitleStyle}>Preferences</h3><p style={cardBodyStyle}>Choose your localized time zones, interface language settings, and view modes.</p></div>
      </div>
    </div>
  );
};

const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' };
const cardStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '1.5rem' };
const cardTitleStyle = { fontSize: '1.25rem', color: '#38bdf8', margin: '0 0 0.5rem 0' };
const cardBodyStyle = { color: '#94a3b8', margin: 0, fontSize: '0.95rem', lineHeight: '1.5' };

export default UserProfile;