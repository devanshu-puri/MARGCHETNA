import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '160px 48px 80px 48px' }}>
      
      {/* Background Radial Glows — new palette */}
      <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '700px', height: '700px', background: 'radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 60%)', zIndex: 0, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', left: '-10%', width: '900px', height: '900px', background: 'radial-gradient(circle, rgba(30,27,75,0.6) 0%, transparent 60%)', zIndex: 0, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '40%', left: '40%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(221,214,254,0.04) 0%, transparent 70%)', zIndex: 0, pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
          <div style={{ height: '1px', width: '40px', background: 'var(--bg2)' }} />
          <span className="font-mono" style={{ color: 'var(--bg3)', fontSize: '13px', fontWeight: 700, letterSpacing: '0.1em' }}>
            TRACK_01 IN COLLABORATION WITH HARMAN
          </span>
        </div>
        
        <h1 style={{ marginBottom: '24px' }}>
          <div style={{ color: 'var(--text0)' }}>AI IN</div>
          <div style={{ background: 'linear-gradient(135deg, var(--bg3) 0%, var(--bg2) 60%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>MOBILITY.</div>
        </h1>

        <div style={{ fontSize: '22px', fontWeight: 300, color: 'var(--text1)', maxWidth: '700px', lineHeight: 1.6, marginBottom: '64px' }}>
          Reimagine the connected cockpit. Build advanced AI models for{' '}
          <span style={{ color: 'var(--text0)', fontWeight: 600 }}>trajectory prediction</span>,{' '}
          <span style={{ color: 'var(--text0)', fontWeight: 600 }}>V2N safety orchestration</span>, and{' '}
          <span style={{ color: 'var(--text0)', fontWeight: 600 }}>context-aware intelligence</span>.
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <button 
            onClick={() => navigate('/dashboard')}
            style={{
              background: 'linear-gradient(135deg, var(--bg2) 0%, #6D28D9 100%)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-ui)',
              fontSize: '17px',
              fontWeight: 700,
              padding: '16px 40px',
              borderRadius: '100px',
              border: '1px solid rgba(221,214,254,0.25)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'all 0.2s',
              boxShadow: '0 8px 32px rgba(139,92,246,0.35)',
            }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(139,92,246,0.5)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(139,92,246,0.35)'; }}
          >
            Launch Live Demo
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--bg3)', animation: 'blink 2s infinite' }} />
          </button>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px', marginTop: '120px', borderTop: '1px solid var(--border)', paddingTop: '40px' }}>
          {[
            { value: '1.31m', label: 'ADE nuScenes Accuracy' },
            { value: '2.5s',  label: 'Collision Warning Lead' },
            { value: '<25ms', label: 'Edge Inference Latency' },
            { value: '6',     label: 'Active AI Engines'     },
          ].map((stat, i) => (
            <div key={i}>
              <div className="font-mono" style={{ fontSize: '36px', fontWeight: 700, background: 'linear-gradient(135deg, var(--bg3), var(--bg2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '16px', color: 'var(--text1)', fontWeight: 500, letterSpacing: '0.01em' }}>{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
