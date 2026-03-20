import React from 'react';

export default function PlaceholderSlot({ label, codeHint, colour = 'var(--blue)' }) {
  return (
    <div 
      style={{ 
        border: `1px dashed ${colour}`, 
        opacity: 0.8,
        background: 'rgba(255,255,255,0.01)', 
        borderRadius: '6px',
        padding: '12px',
        margin: '8px 0',
        textAlign: 'center'
      }}
    >
      <div style={{ color: colour, fontWeight: 700, fontSize: '11px', marginBottom: '4px' }}>
        {label}
      </div>
      <div className="font-mono" style={{ color: 'var(--text2)', fontSize: '9px' }}>
        {codeHint}
      </div>
    </div>
  );
}
