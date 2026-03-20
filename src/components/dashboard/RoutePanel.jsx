import React, { useState } from 'react';
import GlassCard from '../shared/GlassCard';
import PlaceholderSlot from '../shared/PlaceholderSlot';
import { MOCK_ROUTES } from '../../mock';
import { BENGALURU_LOCATIONS } from '../../constants/bengaluruLocations';

export default function RoutePanel() {
  const [routes] = useState(MOCK_ROUTES);
  const [loading, setLoading] = useState(false);

  return (
    <GlassCard accentColour="var(--blue)" style={{ padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ margin: 0 }}>Route Recommendation</h3>
        <span className="font-mono" style={{ fontSize: '9px', padding: '2px 6px', background: 'rgba(0,212,255,0.1)', color: 'var(--blue)', borderRadius: '4px' }}>NSR · Claude Haiku</span>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <select style={selectStyle} defaultValue="loc_1">
          {BENGALURU_LOCATIONS.map(l => <option key={l.id} value={l.id}>{l.label}</option>)}
        </select>
        <div style={{ color: 'var(--text2)' }}>→</div>
        <select style={selectStyle} defaultValue="loc_2">
          {BENGALURU_LOCATIONS.map(l => <option key={l.id} value={l.id}>{l.label}</option>)}
        </select>
      </div>

      <button onClick={() => setLoading(true)} style={{ width: '100%', padding: '8px', background: 'var(--blue)', color: '#000', border: 'none', borderRadius: '4px', fontWeight: 600, cursor: 'pointer', marginBottom: '16px' }}>
        {loading ? 'SCORING...' : 'Score Routes →'}
      </button>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {routes.map(route => (
          <div key={route.id} style={{ 
            padding: '8px 12px', background: 'var(--bg2)', borderRadius: '6px', 
            border: route.recommended ? '1px solid var(--green)' : '1px solid transparent'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: route.recommended ? 'var(--green)' : 'var(--text0)' }}>
                {route.recommended && '★ '} {route.label}
              </span>
              <span className="font-mono" style={{ fontSize: '10px' }}>{route.eta} {route.etaUnit}</span>
            </div>
            
            <div style={{ display: 'flex', gap: '16px', fontSize: '9px', color: 'var(--text1)' }}>
              <span>Score: <span style={{ color: 'var(--blue)' }}>{route.score}</span></span>
              <span>4G: <span style={{ color: 'var(--purple)' }}>{route.signalScore}%</span></span>
              <span>Peds: <span style={{ color: 'var(--orange)' }}>{route.pedestrianConflicts}</span></span>
            </div>
          </div>
        ))}
      </div>

      <PlaceholderSlot 
        label="INTEGRATE: api.scoreRoutes()" 
        codeHint="POST /route { origin, dest }" 
        colour="var(--blue)" 
      />
    </GlassCard>
  );
}

const selectStyle = {
  flex: 1, background: 'var(--bg2)', color: 'var(--text0)', border: '1px solid var(--border)',
  borderRadius: '4px', padding: '6px', fontSize: '10px', outline: 'none'
};
