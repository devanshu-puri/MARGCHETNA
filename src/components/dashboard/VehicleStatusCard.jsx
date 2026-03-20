import React from 'react';
import GlassCard from '../shared/GlassCard';
import PlaceholderSlot from '../shared/PlaceholderSlot';

export default function VehicleStatusCard() {
  return (
    <GlassCard accentColour="var(--blue)" style={{ padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ margin: 0 }}>Vehicle Status</h3>
        <span className="font-mono" style={{ fontSize: '9px', padding: '2px 6px', background: 'rgba(0,212,255,0.1)', color: 'var(--blue)', borderRadius: '4px' }}>Harman Ready Upgrade</span>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div>
          <div style={{ fontSize: '10px', color: 'var(--text1)', textTransform: 'uppercase' }}>Speed</div>
          <div className="font-mono text-neon" style={{ fontSize: '20px', fontWeight: 700 }}>32.4 <span style={{ fontSize: '12px', opacity: 0.6 }}>km/h</span></div>
        </div>
        <div>
          <div style={{ fontSize: '10px', color: 'var(--text1)', textTransform: 'uppercase' }}>Heading</div>
          <div className="font-mono" style={{ fontSize: '15px', color: 'var(--text0)' }}>45° <span style={{ fontSize: '11px', color: 'var(--text1)' }}>NE</span></div>
        </div>
        <div>
          <div style={{ fontSize: '10px', color: 'var(--text1)', textTransform: 'uppercase' }}>Mode</div>
          <div className="font-mono" style={{ fontSize: '11px', color: 'var(--green)' }}>● CONNECTED</div>
        </div>
        <div>
          <div style={{ fontSize: '10px', color: 'var(--text1)', textTransform: 'uppercase' }}>GPS</div>
          <div className="font-mono" style={{ fontSize: '10px', color: 'var(--text0)' }}>12.9716, 77.5946</div>
        </div>
      </div>

      <PlaceholderSlot 
        label="INTEGRATE: useVehicles() → ego_state" 
        codeHint="const { vehicles } = useVehicles(); const ego = vehicles[0];" 
        colour="var(--blue)" 
      />
    </GlassCard>
  );
}
