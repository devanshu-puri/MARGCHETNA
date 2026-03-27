import React from 'react';
import GlassCard from '../shared/GlassCard';

export default function ProblemCards() {
  const problems = [
    {
      title: "Navigation & V2N",
      focus: "Network-Aware Connectivity",
      body: "India's 4G infrastructure has critical gaps. Safety systems depending heavily on cloud connectivity fail exactly where you need them most (basements, remote roads).",
      bullets: ["Identify dead zones", "Pre-fetch crucial routes", "Ensure continuous safety telemetry"]
    },
    {
      title: "Context-Aware Notifs",
      focus: "Behavioral AI",
      body: "70%+ of accidents cite driver distraction. Phones fire alerts exactly when drivers are merging or entering complex intersections.",
      bullets: ["LSTM for maneuver classification", "Defer non-urgent alerts", "Interrupt only for collisions"]
    },
    {
      title: "Bengaluru Congestion",
      focus: "Urban Data Mining",
      body: "Drivers endure peak hour speed drops to 13.9 km/h. Constant stop-and-go requires hyper-vigilant local awareness systems.",
      bullets: ["Local telemetry analytics", "Intelligent rerouting", "Fleet-level reporting"]
    },
    {
      title: "Safety Intelligence",
      focus: "Edge Compute",
      body: "Wrong-way driving and sudden pedestrian movements require immediate edge-level processing, without waiting for a cloud roundtrip.",
      bullets: ["<25ms inference", "Local risk bounding boxes", "Automated broker alerts"]
    }
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', paddingTop: '80px', paddingBottom: '120px' }}>
      <h2 style={{ fontSize: '40px', marginBottom: '64px', color: 'var(--text0)' }}>Problem Statements</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
        {problems.map((p, i) => (
          <GlassCard key={i} style={{ padding: '32px', display: 'flex', flexDirection: 'column' }}>
            <div className="font-mono" style={{ color: 'var(--brand-orange)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.05em', marginBottom: '16px' }}>
              FOCUS // {p.focus.toUpperCase()}
            </div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text0)', marginBottom: '16px' }}>
              {p.title}
            </div>
            <p style={{ color: 'var(--text1)', fontSize: '15px', lineHeight: 1.6, marginBottom: '32px', flex: 1 }}>
              {p.body}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {p.bullets.map((bullet, j) => (
                <div key={j} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--brand-orange)' }}>▹</span>
                  <span style={{ color: 'var(--text0)', fontSize: '14px', fontWeight: 500 }}>{bullet}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
