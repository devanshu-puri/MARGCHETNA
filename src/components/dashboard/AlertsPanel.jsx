import React, { useState } from 'react';
import GlassCard from '../shared/GlassCard';
import PlaceholderSlot from '../shared/PlaceholderSlot';
import { MOCK_ALERTS } from '../../mock';

export default function AlertsPanel() {
  const [alerts] = useState(MOCK_ALERTS);

  const getIconAndColor = (type) => {
    switch (type) {
      case 'WRONG_WAY':          return { icon: '⚠️', color: 'var(--red)' };
      case 'COLLISION_RISK':     return { icon: '🛡️', color: 'var(--orange)' };
      case 'EMERGENCY_VEHICLE':  return { icon: '🚑', color: 'var(--purple)' };
      default:                   return { icon: '🔔', color: 'var(--blue)' };
    }
  };

  return (
    <GlassCard style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ margin: 0 }}>V2N Alert Feed</h3>
        {/* Badge uses dark bg so red text is visible */}
        <span className="font-mono" style={{ fontSize: '12px', padding: '3px 8px', background: 'rgba(239,68,68,0.1)', color: 'var(--red)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '4px' }}>
          Harman Ready Aware
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto', paddingRight: '4px' }} className="scroll-y">
        {alerts.map(alert => {
          const { icon, color } = getIconAndColor(alert.type);
          return (
            <div key={alert.id} style={{
              display: 'flex', gap: '12px', padding: '12px',
              /* Dark background so any coloured text + white message text stays readable */
              background: 'rgba(10,10,20,0.55)',
              borderRadius: '8px',
              borderLeft: `3px solid ${color}`,
              border: `1px solid rgba(221,214,254,0.08)`,
              borderLeftWidth: '3px',
              borderLeftColor: color,
              animation: 'fade-slide-up 0.3s ease-out'
            }}>
              <div style={{ fontSize: '18px', lineHeight: 1 }}>{icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span className="font-mono" style={{ fontSize: '13px', color, fontWeight: 700 }}>{alert.type}</span>
                  <span className="font-mono" style={{ fontSize: '12px', color: 'var(--text2)' }}>3s ago</span>
                </div>
                <div style={{ fontSize: '14px', lineHeight: 1.5, color: 'var(--text0)' }}>{alert.message}</div>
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
