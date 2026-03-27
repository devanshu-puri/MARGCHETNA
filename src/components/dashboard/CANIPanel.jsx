import React from 'react';
import GlassCard from '../shared/GlassCard';
import PlaceholderSlot from '../shared/PlaceholderSlot';
import { useCANI } from '../../hooks/useCANI';

export default function CANIPanel() {
  const { caniState, setCaniState, deferralLog, sendTestNotification } = useCANI();

  const getManoeuvreColor = (m) => {
    switch (m) {
      case 'straight': return 'var(--green)';
      case 'lane_change':
      case 'intersection': return 'var(--orange)';
      case 'hard_brake':
      case 'emergency': return 'var(--red)';
      case 'high_ped_zone': return 'var(--purple)';
      default: return 'var(--blue)';
    }
  };

  const manualSet = (mClass, isSafe) => {
    setCaniState({ manoeuvreClass: mClass, confidence: 0.95, isSafe });
  };

  const mColor = getManoeuvreColor(caniState.manoeuvreClass);

  return (
    <GlassCard style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ margin: 0 }}>Notification Intelligence</h3>
        {/* Badge: light bg → dark text for legibility */}
        <span className="font-mono" style={{ fontSize: '12px', padding: '3px 8px', background: 'rgba(139,92,246,0.15)', color: 'var(--bg3)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '4px' }}>
          Ready Engage · Luna
        </span>
      </div>

      {/* Manoeuvre status bar — dark background so coloured text stays readable */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', background: 'rgba(10,10,20,0.6)', padding: '10px 14px', borderRadius: '8px', border: '1px solid rgba(221,214,254,0.1)' }}>
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: mColor, boxShadow: `0 0 8px ${mColor}`, flexShrink: 0 }} />
        <div className="font-mono" style={{ fontSize: '14px', flex: 1, textTransform: 'uppercase', color: mColor, fontWeight: 700 }}>{caniState.manoeuvreClass}</div>
        <div className="font-mono" style={{ fontSize: '13px', color: 'var(--text1)' }}>{(caniState.confidence * 100).toFixed(0)}% CONF</div>
      </div>

      <div style={{ fontSize: '13px', color: 'var(--text1)', marginBottom: '10px', fontWeight: 600 }}>Test Manoeuvres</div>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <button onClick={() => manualSet('straight', true)} style={btnStyle}>Straight</button>
        <button onClick={() => manualSet('lane_change', false)} style={btnStyle}>Lane Change</button>
        <button onClick={() => manualSet('high_ped_zone', false)} style={btnStyle}>High Ped Zone</button>
      </div>

      <div style={{ fontSize: '13px', color: 'var(--text1)', marginBottom: '10px', fontWeight: 600 }}>Push Notification</div>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <button onClick={() => sendTestNotification('WhatsApp')} style={btnStyle}>WhatsApp</button>
        <button onClick={() => sendTestNotification('Zomato')} style={btnStyle}>Zomato</button>
        <button onClick={() => sendTestNotification('SAFETY ALERT')} style={{ ...btnStyle, borderColor: 'var(--red)', color: 'var(--red)' }}>SAFETY ALERT</button>
      </div>

      <div style={{ maxHeight: '110px', overflowY: 'auto' }} className="scroll-y">
        {deferralLog.map(log => (
          <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', borderBottom: '1px solid var(--border)', padding: '6px 0', color: 'var(--text0)' }}>
            <span>{log.type}</span>
            <span className="font-mono" style={{ color: log.status === 'DEFERRED' ? 'var(--orange)' : 'var(--green)' }}>{log.status}</span>
          </div>
        ))}
      </div>

      <PlaceholderSlot 
        label="INTEGRATE: useCANI() → live MQTT /nexus/cani feed" 
        codeHint="Replaces manual buttons above with real-time IMU output" 
        colour="var(--purple)" 
      />
    </GlassCard>
  );
}

const btnStyle = {
  background: 'rgba(30,27,75,0.8)',
  color: 'var(--text0)',
  border: '1px solid rgba(221,214,254,0.2)',
  borderRadius: '6px',
  padding: '7px 14px',
  fontSize: '13px',
  cursor: 'pointer',
  fontFamily: 'var(--font-ui)',
  fontWeight: 500,
  transition: 'all 0.2s',
};
