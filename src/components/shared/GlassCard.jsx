import React from 'react';

export default function GlassCard({ children, accentColour, glowColour, className = '', style = {} }) {
  return (
    <div 
      className={`glass-panel ${className}`} 
      style={{
        borderTop: accentColour ? `2px solid ${accentColour}` : undefined,
        boxShadow: glowColour ? `0 4px 24px ${glowColour}, inset 0 1px 0 rgba(255,255,255,0.04)` : undefined,
        ...style
      }}
    >
      {children}
    </div>
  );
}
