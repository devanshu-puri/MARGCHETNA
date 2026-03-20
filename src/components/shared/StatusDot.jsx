import React from 'react';

export default function StatusDot({ colour, label, animated = false }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <div 
        style={{
          width: '7px', 
          height: '7px', 
          borderRadius: '50%', 
          backgroundColor: colour,
          animation: animated ? 'blink 2s infinite' : 'none',
          boxShadow: `0 0 8px ${colour}`
        }} 
      />
      {label && <span className="font-mono" style={{ fontSize: '9px', color: 'var(--text1)' }}>{label}</span>}
    </div>
  );
}
