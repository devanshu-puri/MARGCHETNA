import React from 'react';

export default function GlassCard({ children, accentType, className = '', style = {} }) {
  // accentType can be 'orange' or 'blue' mapping to CSS glow classes
  const glowClass = accentType ? `glow-${accentType}` : '';
  
  return (
    <div className={`glass-panel ${glowClass} ${className}`} style={style}>
      {children}
    </div>
  );
}
