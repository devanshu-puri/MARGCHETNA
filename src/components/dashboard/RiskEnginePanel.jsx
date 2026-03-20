import React, { useState, useEffect } from 'react';
import GlassCard from '../shared/GlassCard';
import PlaceholderSlot from '../shared/PlaceholderSlot';

export default function RiskEnginePanel() {
  const [ttc, setTtc] = useState(2.1);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTtc(prev => (prev <= 0.1 ? 2.5 : prev - 0.1));
      setBlink(b => !b);
    }, 120);
    return () => clearInterval(timer);
  }, []);

  return (
    <GlassCard accentColour="var(--orange)" glowColour="var(--orange)" style={{ padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ margin: 0 }}>Risk Engine</h3>
        <span className="font-mono" style={{ fontSize: '9px', padding: '2px 6px', background: 'rgba(255,155,61,0.1)', color: 'var(--orange)', borderRadius: '4px' }}>TTC Monitor</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: '10px', color: 'var(--text1)', textTransform: 'uppercase', marginBottom: '4px' }}>Time To Collision</div>
          <div className="font-mono" style={{ 
            fontSize: '42px', fontWeight: 700, color: ttc < 1.0 ? 'var(--red)' : 'var(--orange)', 
            textShadow: '0 0 16px rgba(255,155,61,0.5)',
            opacity: ttc < 0.5 && blink ? 0.3 : 1
          }}>
            {ttc.toFixed(1)}s
          </div>
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
          <div style={{ background: ttc < 1.0 ? 'var(--red-dim)' : 'var(--orange-dim)', border: `1px solid ${ttc < 1.0 ? 'var(--red)' : 'var(--orange)'}`, padding: '4px 12px', borderRadius: '4px', fontSize: '10px', fontWeight: 700, color: ttc < 1.0 ? 'var(--red)' : 'var(--orange)' }}>
            {ttc < 1.0 ? 'HIGH RISK' : 'MEDIUM RISK'}
          </div>
          <div>
            <div style={{ fontSize: '9px', color: 'var(--text1)', textAlign: 'right' }}>NEAREST AGENT</div>
            <div className="font-mono" style={{ fontSize: '12px' }}>ped_0 (1.4m)</div>
          </div>
        </div>
      </div>

      <PlaceholderSlot 
        label="INTEGRATE: useAlerts() → extract TTC from COLLISION_RISK type" 
        codeHint="const { alerts } = useAlerts(); const risk = alerts[0];" 
        colour="var(--orange)" 
      />
    </GlassCard>
  );
}
