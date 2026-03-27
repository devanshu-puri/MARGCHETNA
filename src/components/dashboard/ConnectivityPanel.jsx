import React from 'react';
import GlassCard from '../shared/GlassCard';
import PlaceholderSlot from '../shared/PlaceholderSlot';

export default function ConnectivityPanel() {
  const signalScore = 82; // mock
  const isDeadZone = signalScore < 40;

  return (
    <GlassCard accentColour="var(--blue)" style={{ padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ margin: 0 }}>Connectivity</h3>
        <span className="font-mono" style={{ fontSize: '12px', padding: '3px 8px', background: 'rgba(59,130,246,0.12)', color: 'var(--blue)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: '4px' }}>Ready Connect</span>
      </div>

      <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '13px', color: 'var(--text1)', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 600 }}>Signal Strength</div>
          <div style={{ width: '100%', height: '6px', background: 'var(--bg3)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${signalScore}%`, height: '100%', background: isDeadZone ? 'var(--red)' : signalScore < 70 ? 'var(--orange)' : 'var(--green)' }} />
          </div>
          {isDeadZone && <div className="font-mono" style={{ fontSize: '13px', color: 'var(--red)', marginTop: '6px', fontWeight: 700, animation: 'blink 1s infinite' }}>DEAD ZONE PREDICTED AHEAD</div>}
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="font-mono" style={{ fontSize: '28px', fontWeight: 700, color: isDeadZone ? 'var(--red)' : 'var(--green)' }}>{signalScore}</div>
          <div className="font-mono" style={{ fontSize: '13px', color: 'var(--blue)', fontWeight: 600 }}>4G LTE</div>
        </div>
      </div>

      <PlaceholderSlot 
        label="INTEGRATE: api.getSignalHeatmap()" 
        codeHint="score computed from PostGIS grid" 
        colour="var(--blue)" 
      />
    </GlassCard>
  );
}
