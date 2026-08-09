import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      padding: '16px 28px',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontSize: '12px',
      color: 'var(--text-muted)',
    }}>
      <span>© 2026 <strong style={{ color: 'var(--text-secondary)' }}>AdFusion</strong>. All rights reserved.</span>
      <span>Admin Panel v1.0</span>
    </footer>
  );
};

export default Footer;