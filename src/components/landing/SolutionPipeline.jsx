import React from 'react';

export default function SolutionPipeline() {
  return (
    <div style={{ margin: '120px 0' }}>
      <h2 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '64px' }}>How Synapse Nexus AI Works</h2>
      
      <div style={{ position: 'relative', width: '100%', height: '180px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Animated flow line behind nodes */}
        <div style={{ position: 'absolute', top: '50%', left: '50px', right: '50px', height: '2px', zIndex: 0 }}>
          <svg width="100%" height="20" style={{ position: 'absolute', top: '-9px' }}>
            <path d="M0,10 L1000,10" stroke="rgba(0,212,255,0.4)" strokeWidth="1.5" strokeDasharray="6,3" fill="none" style={{ animation: 'flow-dash 1.5s linear infinite' }} />
          </svg>
        </div>

        {/* Nodes */}
        {[
          { label: 'Sensors', sub: 'GPS · IMU · Camera', color: 'var(--blue)', icon: '📡' },
          { label: 'Prediction', sub: 'Social Transformer', color: 'var(--teal)', icon: '🧠' },
          { label: 'Risk Engine', sub: 'TTC · Conflict', color: 'var(--orange)', icon: '⚡' },
          { label: 'Alerts', sub: 'V2N Broadcast', color: 'var(--red)', icon: '🚨' },
          { label: 'Cloud', sub: 'Analytics · OTA', color: 'var(--purple)', icon: '☁️' }
        ].map((node, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, width: '140px' }}>
            <div style={{ 
              width: '52px', height: '52px', borderRadius: '50%', background: 'var(--bg2)', 
              border: `2px solid ${node.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '24px', boxShadow: `0 0 16px ${node.color}`
            }}>
              {node.icon}
            </div>
            <div style={{ marginTop: '12px', fontSize: '12px', fontWeight: 600 }}>{node.label}</div>
            <div className="font-mono" style={{ fontSize: '10px', color: 'var(--text1)', marginTop: '4px', textAlign: 'center' }}>
              {node.sub}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
