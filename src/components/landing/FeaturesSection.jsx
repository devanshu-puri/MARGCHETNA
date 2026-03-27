import React from 'react';
import GlassCard from '../shared/GlassCard';

export default function FeaturesSection() {
  const features = [
    {
      title: "Predictive Trajectory AI",
      body: "Social Transformer trained on nuScenes predicts where every pedestrian and cyclist will be in the next 3 seconds, generating 3 multi-modal path hypotheses per agent.",
      badge: "Social LSTM · ADE 1.31m"
    },
    {
      title: "Risk Intelligence Engine",
      body: "Computes Time-to-Collision in real time. When predicted trajectory intersects the ego-vehicle path, a V2N collision-risk alert fires instantly.",
      badge: "Bayesian Filter · <5ms"
    },
    {
      title: "Network-Aware Routing",
      body: "Routes scored on three factors: ETA, 4G connectivity reliability, and predicted pedestrian conflict density. Avoids dead zones before you reach them.",
      badge: "XGBoost NSR · HERE Maps"
    }
  ];

  return (
    <div style={{ marginTop: '100px', marginBottom: '160px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '64px' }}>Core Capabilities</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
        {features.map((f, i) => (
          <GlassCard key={i} className="glow-purple" style={{ padding: '36px', display: 'flex', flexDirection: 'column' }}>
            <div style={{
              fontSize: '22px', fontWeight: 700, marginBottom: '16px',
              background: 'linear-gradient(135deg, var(--bg3), var(--bg2))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
            }}>
              {f.title}
            </div>
            <p style={{ fontSize: '16px', lineHeight: 1.7, flex: 1 }}>
              {f.body}
            </p>
            <div className="font-mono" style={{
              fontSize: '13px', padding: '8px 14px',
              background: 'rgba(139,92,246,0.15)',
              border: '1px solid rgba(221,214,254,0.15)',
              borderRadius: '8px', marginTop: '24px',
              display: 'inline-block', color: 'var(--bg3)'
            }}>
              {f.badge}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
