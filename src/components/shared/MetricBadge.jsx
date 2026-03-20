import React from 'react';

export default function MetricBadge({ value, label, colour, large = false }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div className="font-mono" style={{ color: colour, fontSize: large ? '28px' : '16px', fontWeight: 700 }}>
        {value}
      </div>
      <div style={{ color: 'var(--text1)', fontSize: '10px', textTransform: 'uppercase', marginTop: '2px' }}>
        {label}
      </div>
    </div>
  );
}
