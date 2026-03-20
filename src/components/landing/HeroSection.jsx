import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../shared/GlassCard';

export default function HeroSection() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    // Resize handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      dx: (Math.random() - 0.5) * 0.6,
      dy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2 + 1
    }));

    let animationFrameId;
    
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Update & Draw particles
      ctx.fillStyle = 'rgba(0,212,255,0.4)';
      particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Connections
      ctx.strokeStyle = 'rgba(0,212,255,0.06)';
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      
      animationFrameId = requestAnimationFrame(render);
    };
    
    render();
    
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: 'calc(100vh - 56px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 0 }} />
      
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.25)', borderRadius: '20px', padding: '4px 14px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--blue)', textTransform: 'uppercase', marginBottom: '24px' }}>
          MAHE Mobility Challenge 2026 · Track 01
        </div>
        
        <h1 className="text-neon" style={{ margin: 0 }}>Synapse Nexus AI</h1>
        <div style={{ fontSize: '20px', fontWeight: 300, color: 'var(--text1)', maxWidth: '600px', marginTop: '16px' }}>
          Predictive, Context-Aware & Connected Mobility Intelligence
        </div>
        <div className="font-mono" style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '8px' }}>
          Social Transformer · V2N Alerts · Network-Adaptive Routing · nuScenes PS1
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginTop: '48px' }}>
          <button 
            onClick={() => navigate('/dashboard')}
            style={{
              background: 'linear-gradient(135deg, var(--blue), var(--purple))',
              color: '#000', fontFamily: 'var(--font-ui)', fontSize: '14px', fontWeight: 700,
              padding: '14px 36px', borderRadius: '8px', border: 'none', cursor: 'pointer',
              boxShadow: '0 0 32px rgba(0,212,255,0.4)', transition: 'all 0.2s'
            }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.04) translateY(-2px)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; }}
          >
            Launch Live Demo →
          </button>
          
          <a onClick={() => navigate('/architecture')} style={{ fontFamily: 'var(--font-ui)', fontSize: '13px', color: 'var(--text1)', textDecoration: 'underline', cursor: 'pointer' }}>
            View Architecture ↓
          </a>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: '100px', zIndex: 1, width: '100%', display: 'flex', justifyContent: 'center', gap: '24px' }}>
        <GlassCard style={{ padding: '16px 24px' }}>
          <div className="font-mono" style={{ fontSize: '28px', fontWeight: 700, color: 'var(--teal)' }}>1.31m ADE</div>
          <div style={{ fontSize: '11px', color: 'var(--text1)' }}>nuScenes Accuracy</div>
        </GlassCard>
        <GlassCard style={{ padding: '16px 24px' }}>
          <div className="font-mono" style={{ fontSize: '28px', fontWeight: 700, color: 'var(--orange)' }}>2.5s Lead</div>
          <div style={{ fontSize: '11px', color: 'var(--text1)' }}>Collision Warning</div>
        </GlassCard>
        <GlassCard style={{ padding: '16px 24px' }}>
          <div className="font-mono" style={{ fontSize: '28px', fontWeight: 700, color: 'var(--blue)' }}>&lt;25ms</div>
          <div style={{ fontSize: '11px', color: 'var(--text1)' }}>Edge Inference</div>
        </GlassCard>
        <GlassCard style={{ padding: '16px 24px' }}>
          <div className="font-mono" style={{ fontSize: '28px', fontWeight: 700, color: 'var(--purple)' }}>6 Models</div>
          <div style={{ fontSize: '11px', color: 'var(--text1)' }}>AI Engines Active</div>
        </GlassCard>
      </div>

      <div style={{ position: 'absolute', bottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: '2px', height: '60px', backgroundColor: 'var(--blue)', opacity: 0.5, marginBottom: '8px' }} />
        <div className="font-mono" style={{ fontSize: '9px', color: 'var(--text2)', opacity: 0.8 }}>SCROLL</div>
      </div>
    </div>
  );
}
