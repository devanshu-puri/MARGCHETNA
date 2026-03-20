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
    <GlassCard accentColour="var(--purple)" style={{ padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ margin: 0 }}>Notification Intelligence</h3>
        <span className="font-mono" style={{ fontSize: '9px', padding: '2px 6px', background: 'rgba(123,97,255,0.1)', color: 'var(--purple)', borderRadius: '4px' }}>Ready Engage · Luna</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', background: 'var(--bg2)', padding: '8px 12px', borderRadius: '6px' }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: mColor, boxShadow: `0 0 8px ${mColor}` }} />
        <div className="font-mono" style={{ fontSize: '12px', flex: 1, textTransform: 'uppercase', color: mColor }}>{caniState.manoeuvreClass}</div>
        <div className="font-mono" style={{ fontSize: '10px', color: 'var(--text1)' }}>{(caniState.confidence * 100).toFixed(0)}% CONFIDENCE</div>
      </div>

      <div style={{ fontSize: '10px', color: 'var(--text1)', marginBottom: '8px' }}>Test Manoeuvres</div>
      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '16px' }}>
        <button onClick={() => manualSet('straight', true)} style={btnStyle}>Straight</button>
        <button onClick={() => manualSet('lane_change', false)} style={btnStyle}>Lane Change</button>
        <button onClick={() => manualSet('high_ped_zone', false)} style={btnStyle}>High Ped Zone</button>
      </div>

      <div style={{ fontSize: '10px', color: 'var(--text1)', marginBottom: '8px' }}>Push Notification</div>
      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '16px' }}>
        <button onClick={() => sendTestNotification('WhatsApp')} style={btnStyle}>WhatsApp</button>
        <button onClick={() => sendTestNotification('Zomato')} style={btnStyle}>Zomato</button>
        <button onClick={() => sendTestNotification('SAFETY ALERT')} style={{ ...btnStyle, borderColor: 'var(--red)', color: 'var(--red)' }}>SAFETY ALERT</button>
      </div>

      <div style={{ maxHeight: '100px', overflowY: 'auto' }} className="scroll-y">
        {deferralLog.map(log => (
          <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', borderBottom: '1px solid var(--border)', padding: '4px 0' }}>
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
  background: 'var(--bg3)', color: 'var(--text0)', border: '1px solid var(--border)',
  borderRadius: '4px', padding: '4px 8px', fontSize: '10px', cursor: 'pointer', fontFamily: 'var(--font-ui)'
};
