import React from 'react';

export default function MetricBadge({ value, label, colour, large = false }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div className="font-mono" style={{ color: colour, fontSize: large ? '30px' : '20px', fontWeight: 700, lineHeight: 1.1 }}>
        {value}
      </div>
      <div style={{ color: 'var(--text1)', fontSize: '13px', textTransform: 'uppercase', marginTop: '4px', letterSpacing: '0.04em' }}>
        {label}
      </div>
    </div>
  );
}
