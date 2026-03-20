import React, { useState } from 'react';
import GlassCard from '../shared/GlassCard';
import PlaceholderSlot from '../shared/PlaceholderSlot';
import { MOCK_ALERTS } from '../../mock';

export default function AlertsPanel() {
  const [alerts] = useState(MOCK_ALERTS);

  const getIconAndColor = (type) => {
    switch (type) {
      case 'WRONG_WAY': return { icon: '⚠️', color: 'var(--red)' };
      case 'COLLISION_RISK': return { icon: '🛡️', color: 'var(--orange)' };
      case 'EMERGENCY_VEHICLE': return { icon: '🚑', color: 'var(--purple)' };
      default: return { icon: '🔔', color: 'var(--blue)' };
    }
  };

  return (
    <GlassCard accentColour="var(--red)" style={{ padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ margin: 0 }}>V2N Alert Feed</h3>
        <span className="font-mono" style={{ fontSize: '9px', padding: '2px 6px', background: 'rgba(255,77,106,0.1)', color: 'var(--red)', borderRadius: '4px' }}>Harman Ready Aware</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '180px', overflowY: 'auto', paddingRight: '4px' }} className="scroll-y">
        {alerts.map(alert => {
          const { icon, color } = getIconAndColor(alert.type);
          return (
            <div key={alert.id} style={{ display: 'flex', gap: '12px', padding: '10px', background: 'var(--bg2)', borderRadius: '6px', borderLeft: `2px solid ${color}`, animation: 'fade-slide-up 0.3s ease-out' }}>
              <div style={{ fontSize: '16px' }}>{icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span className="font-mono" style={{ fontSize: '10px', color, fontWeight: 700 }}>{alert.type}</span>
                  <span className="font-mono" style={{ fontSize: '9px', color: 'var(--text2)' }}>3s ago</span>
                </div>
                <div style={{ fontSize: '11px', lineHeight: 1.4, color: 'var(--text0)' }}>{alert.message}</div>
              </div>
            </div>
          );
        })}
      </div>

      <PlaceholderSlot 
        label="INTEGRATE: mqttSubscribe('nexus/alerts/#')" 
        codeHint="useAlerts() → auto prepends" 
        colour="var(--red)" 
      />
    </GlassCard>
  );
}
