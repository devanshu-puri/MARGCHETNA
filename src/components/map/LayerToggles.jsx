import React from 'react';
import GlassCard from '../shared/GlassCard';

export default function LayerToggles({ layers, setLayers }) {
  const toggle = (key) => setLayers(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <GlassCard style={{ position: 'absolute', top: '16px', right: '16px', padding: '12px', minWidth: '180px', zIndex: 10 }}>
      {Object.entries(layers).map(([k, v]) => (
        <label onClick={() => toggle(k)} key={k} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', cursor: 'pointer', fontSize: '11px', color: v ? 'var(--text0)' : 'var(--text1)' }}>
          <span>{k.replace('Layer', '')}</span>
          <div style={{ width: '28px', height: '16px', background: v ? 'var(--blue)' : 'var(--bg3)', borderRadius: '8px', position: 'relative', transition: '0.2s' }}>
            <div style={{ position: 'absolute', top: '2px', left: v ? '14px' : '2px', width: '12px', height: '12px', background: '#fff', borderRadius: '50%', transition: '0.2s' }} />
          </div>
        </label>
      ))}
    </GlassCard>
  );
}
