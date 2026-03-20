import React from 'react';
import GlassCard from '../shared/GlassCard';
import MetricBadge from '../shared/MetricBadge';

export default function MetricsPanel() {
  return (
    <GlassCard accentColour="var(--gold)" style={{ padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ margin: 0 }}>AI Model Metrics</h3>
        <span className="font-mono" style={{ fontSize: '9px', padding: '2px 6px', background: 'rgba(255,208,96,0.1)', color: 'var(--gold)', borderRadius: '4px' }}>nuScenes Benchmark</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px 8px' }}>
        <MetricBadge value="1.31m" label="ADE" colour="var(--teal)" />
        <MetricBadge value="2.40m" label="FDE" colour="var(--blue)" />
        <MetricBadge value="22ms" label="Latency" colour="var(--gold)" />
        <MetricBadge value="45" label="FPS" colour="var(--green)" />
        <MetricBadge value="5" label="Agents" colour="var(--orange)" />
        <MetricBadge value="94%" label="Confidence" colour="var(--purple)" />
      </div>
    </GlassCard>
  );
}
