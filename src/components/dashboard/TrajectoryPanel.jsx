import React, { useState } from 'react';
import GlassCard from '../shared/GlassCard';
import MetricBadge from '../shared/MetricBadge';
import PlaceholderSlot from '../shared/PlaceholderSlot';
import { MOCK_TRAJECTORY } from '../../mock';

export default function TrajectoryPanel() {
  const [trajectoryData] = useState(MOCK_TRAJECTORY);
  
  return (
    <GlassCard accentColour="var(--teal)" style={{ padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ margin: 0 }}>Trajectory Prediction</h3>
        <span className="font-mono" style={{ fontSize: '9px', padding: '2px 6px', background: 'rgba(0,229,195,0.1)', color: 'var(--teal)', borderRadius: '4px' }}>PS1 · Social LSTM</span>
      </div>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
        <MetricBadge value={trajectoryData.ade.toFixed(2) + "m"} label="ADE (Current)" colour="var(--teal)" />
        <MetricBadge value={trajectoryData.fde.toFixed(2) + "m"} label="FDE (Current)" colour="var(--blue)" />
        <MetricBadge value={trajectoryData.predictions.length} label="Active Agents" colour="var(--orange)" />
      </div>

      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
        <div style={{ fontSize: '10px', color: 'var(--text1)', textTransform: 'uppercase', marginBottom: '6px' }}>Live Predictions</div>
        {trajectoryData.predictions.slice(0, 3).map((agent) => (
          <div key={agent.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '4px 0', padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
            <span className="font-mono" style={{ fontSize: '10px' }}>{agent.id}</span>
            <div style={{ display: 'flex', gap: '4px' }}>
              {agent.paths.map((p, j) => {
                const colors = { high: 'var(--red)', medium: 'var(--orange)', low: 'var(--teal)' };
                const bg = colors[p.risk] || 'var(--blue)';
                return (
                  <div key={j} className="font-mono" style={{ fontSize: '8px', padding: '2px 4px', borderRadius: '3px', border: `1px solid ${bg}`, color: bg }}>
                    {(p.probability * 100).toFixed(0)}%
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <PlaceholderSlot 
        label="INTEGRATE: useTrajectory() → /ws/trajectory WebSocket" 
        codeHint="const { trajectoryData } = useTrajectory(); setTrajectoryData(data);" 
        colour="var(--teal)" 
      />
    </GlassCard>
  );
}
