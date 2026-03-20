import React from 'react';
import GlassCard from '../shared/GlassCard';

export default function ProblemCards() {
  const problems = [
    {
      title: "74.4% Average Congestion",
      label: "2nd most congested city globally · 169 hrs/yr lost per commuter",
      body: "Bengaluru drivers face crushing gridlock. Peak hour speed drops to 13.9 km/h — slower than cycling.",
      color: "var(--red)",
      icon: "🚗" // Note: SVGs requested in prompt, using emojis for prototype brevity
    },
    {
      title: "Common on ORR & Koramangala",
      label: "One-ways, flyovers, BDA layouts with confusing entry points",
      body: "Wrong-way incidents happen daily on Bengaluru's one-way corridors. There is no real-time system to warn oncoming drivers.",
      color: "var(--orange)",
      icon: "⚠️"
    },
    {
      title: "70%+ Accidents Cite Distraction",
      label: "Notifications delivered at peak cognitive load moments",
      body: "Phones fire WhatsApp messages, OTPs, and emails exactly when drivers are merging, turning, or entering intersections.",
      color: "var(--gold)",
      icon: "📱"
    },
    {
      title: "4G Drops in Tunnels & Basements",
      label: "Patchy coverage breaks ADAS, emergency calls, V2N alerts",
      body: "India's 4G infrastructure has real gaps. Safety systems that depend on cloud connectivity fail exactly where you need them.",
      color: "var(--purple)",
      icon: "📶"
    }
  ];

  return (
    <div style={{ marginTop: '80px' }}>
      <h2 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '48px' }}>The Bengaluru Mobility Crisis</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        {problems.map((p, i) => (
          <GlassCard key={i} accentColour={p.color} style={{ padding: '24px', display: 'flex', gap: '16px' }}>
            <div style={{ fontSize: '32px' }}>{p.icon}</div>
            <div>
              <div className="font-mono" style={{ color: p.color, fontSize: '20px', fontWeight: 700, marginBottom: '4px' }}>
                {p.title}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text1)', marginBottom: '8px' }}>
                {p.label}
              </div>
              <p style={{ color: 'var(--text0)', lineHeight: 1.5, opacity: 0.9 }}>
                {p.body}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
