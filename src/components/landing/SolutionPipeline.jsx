import React from 'react';

export default function SolutionPipeline() {
  return (
    <div style={{ margin: '160px 0' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '80px' }}>Architectural Flow</h2>
      
      <div style={{ position: 'relative', width: '100%', height: '200px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Animated gradient flow line */}
        <div style={{ position: 'absolute', top: '50%', left: '50px', right: '50px', height: '2px', zIndex: 0 }}>
          <svg width="100%" height="20" style={{ position: 'absolute', top: '-9px' }}>
            <defs>
              <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E1B4B" />
                <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#DDD6FE" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <path d="M0,10 L2000,10" stroke="url(#pipeGrad)" strokeWidth="1.5" strokeDasharray="8,4" fill="none" />
          </svg>
        </div>

        {/* Nodes */}
        {[
          { label: 'Sensors',     sub: 'GPS · IMU · Camera',   color: 'var(--bg2)',    icon: '📡' },
          { label: 'Prediction',  sub: 'Social Transformer',    color: 'var(--bg3)',    icon: '🧠' },
          { label: 'Risk Engine', sub: 'TTC · Conflict',        color: 'var(--purple)', icon: '⚡' },
          { label: 'Alerts',      sub: 'V2N Broadcast',         color: 'var(--red)',    icon: '🚨' },
          { label: 'Cloud',       sub: 'Analytics · OTA',       color: 'var(--teal)',   icon: '☁️' },
        ].map((node, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, width: '140px' }}>
            <div style={{ 
              width: '68px', height: '68px', borderRadius: '16px',
              background: 'rgba(30, 27, 75, 0.6)',
              backdropFilter: 'blur(12px)',
              border: `1px solid rgba(221,214,254,0.15)`,
              borderTop: `2px solid ${node.color}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '30px',
              boxShadow: `0 4px 24px rgba(10,10,20,0.5)`,
            }}>
              {node.icon}
            </div>
            <div style={{ marginTop: '16px', fontSize: '16px', fontWeight: 700, color: 'var(--text0)' }}>{node.label}</div>
            <div className="font-mono" style={{ fontSize: '13px', color: 'var(--text1)', marginTop: '6px', textAlign: 'center' }}>
              {node.sub}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
