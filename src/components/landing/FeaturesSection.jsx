import React from 'react';
import GlassCard from '../shared/GlassCard';

export default function FeaturesSection() {
  const features = [
    {
      title: "Predictive Trajectory AI",
      body: "Social Transformer trained on nuScenes predicts where every pedestrian and cyclist will be in the next 3 seconds, generating 3 multi-modal path hypotheses per agent.",
      badge: "Social LSTM · nuScenes · ADE 1.31m",
      color: "var(--teal)",
      icon: "🛤️"
    },
    {
      title: "Risk Intelligence Engine",
      body: "Computes Time-to-Collision in real time. When predicted trajectory intersects the ego-vehicle path within 2.5 seconds, a V2N collision-risk alert fires instantly.",
      badge: "TTC Engine · Bayesian Filter · <5ms",
      color: "var(--orange)",
      icon: "🛡️"
    },
    {
      title: "Network-Aware Routing",
      body: "Routes scored on three factors: ETA, 4G connectivity reliability, and predicted pedestrian conflict density. Avoids dead zones before you reach them.",
      badge: "XGBoost NSR · HERE Maps · Claude Haiku",
      color: "var(--blue)",
      icon: "🗺️"
    },
    {
      title: "Context-Aware Notifications",
      body: "CANI LSTM classifies your driving manoeuvre at 10 Hz. Non-urgent notifications are silenced during lane changes, intersections, and high-pedestrian zones automatically.",
      badge: "CANI LSTM · BiLSTM · <10ms",
      color: "var(--purple)",
      icon: "🔕"
    },
    {
      title: "V2N Safety Alerts",
      body: "Wrong-way vehicles and predicted collision corridors are broadcast to all NEXUS-enabled vehicles within 500 metres via MQTT V2N. Fully ETSI ITS protocol compatible.",
      badge: "MQTT · Harman Ready Aware · ETSI ITS",
      color: "var(--red)",
      icon: "📡"
    }
  ];

  return (
    <div style={{ marginTop: '100px' }}>
      <h2 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '48px' }}>Five AI Capabilities, One Platform</h2>
      
      <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '20px' }}>
        {features.map((f, i) => (
          <GlassCard key={i} accentColour={f.color} style={{ minWidth: '300px', flex: 1, padding: '24px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: `rgba(255,255,255,0.05)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', marginBottom: '16px' }}>
              {f.icon}
            </div>
            <div style={{ fontSize: '15px', fontWeight: 600, marginBottom: '8px' }}>{f.title}</div>
            <p style={{ fontSize: '13px', color: 'var(--text1)', lineHeight: 1.6, flex: 1 }}>
              {f.body}
            </p>
            <div className="font-mono" style={{ fontSize: '9px', padding: '6px 10px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', marginTop: '16px', display: 'inline-block' }}>
              {f.badge}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
