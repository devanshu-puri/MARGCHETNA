import React from 'react';

export default function SectionLabel({ text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', margin: '16px 0 8px 0' }}>
      <span className="font-mono" style={{ color: 'var(--text2)', fontSize: '9px', textTransform: 'uppercase', marginRight: '12px' }}>
        {text}
      </span>
      <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border)' }} />
    </div>
  );
}
