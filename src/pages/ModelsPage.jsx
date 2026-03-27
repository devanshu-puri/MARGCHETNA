import React, { useState, useEffect } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/shared/GlassCard';
import MetricBadge from '../components/shared/MetricBadge';

// ── Animations injected directly for this page ──────────────────────────────
const PAGE_STYLES = `
@keyframes flow-dash {
  to { stroke-dashoffset: -20; }
}
@keyframes pulse-node {
  0%, 100% { filter: drop-shadow(0 0 5px currentColor); }
  50% { filter: drop-shadow(0 0 15px currentColor); }
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes code-typing {
  from { width: 0; }
  to { width: 100%; }
}
.model-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: default;
}
.model-card:hover {
  transform: translateY(-4px);
  background: rgba(139, 92, 246, 0.08) !important;
  border-color: rgba(139, 92, 246, 0.3) !important;
}
.data-pipe {
  stroke-dasharray: 6 4;
  animation: flow-dash 1s linear infinite;
}
.fade-up-1 { animation: fade-up 0.6s ease-out forwards; }
.fade-up-2 { animation: fade-up 0.6s ease-out 0.1s forwards; opacity: 0; }
.fade-up-3 { animation: fade-up 0.6s ease-out 0.2s forwards; opacity: 0; }
.fade-up-4 { animation: fade-up 0.6s ease-out 0.3s forwards; opacity: 0; }
`;

// ── Animated Counter Hook ───────────────────────────────────────────────────
function useAnimatedCounter(endValue, duration = 1500, decimals = 2) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutExpo
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(endValue * ease);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(tick);
      }
    };

    animationFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrame);
  }, [endValue, duration]);

  return value.toFixed(decimals);
}

// ── Header Component ────────────────────────────────────────────────────────
const SectionHeader = ({ title, subtitle, badge }) => (
  <div style={{ marginBottom: '32px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
      <h2 style={{ fontSize: '28px', margin: 0, color: 'var(--text0)', fontWeight: 300, letterSpacing: '-0.02em' }}>{title}</h2>
      {badge && (
        <span style={{
          padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontFamily: 'var(--font-mono)',
          background: 'rgba(139, 92, 246, 0.15)', color: '#A78BFA', border: '1px solid rgba(139, 92, 246, 0.3)'
        }}>
          {badge}
        </span>
      )}
    </div>
    <div style={{ color: 'var(--text2)', fontSize: '16px', fontWeight: 300 }}>{subtitle}</div>
  </div>
);

// ── Main Page Component ─────────────────────────────────────────────────────
export default function ModelsPage() {
  const animatedADE = useAnimatedCounter(1.31, 2000, 2);
  const animatedFDE = useAnimatedCounter(2.40, 2000, 2);
  const animatedFPS = useAnimatedCounter(45, 2000, 0);

  return (
    <PageWrapper>
      <style>{PAGE_STYLES}</style>
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', display: 'flex', flexDirection: 'column', gap: '64px' }}>
        
        {/* ── 1. Hero Header ── */}
        <div className="fade-up-1" style={{ textAlign: 'center', marginTop: '20px' }}>
          <h1 className="text-neon" style={{ fontSize: '56px', marginBottom: '16px', letterSpacing: '-0.03em' }}>
            AI Models Engine
          </h1>
          <p style={{ fontSize: '20px', color: 'var(--text1)', maxWidth: '600px', margin: '0 auto', fontWeight: 300 }}>
            Deep Dive: Social LSTM &amp; Context Awareness Architecture
          </p>
        </div>

        {/* ── 2. Model Overview Grid ── */}
        <section className="fade-up-2">
          <SectionHeader title="Active Inference Engines" subtitle="Currently running neural networks across the Synapse Nexus platform." />
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            {[
              { id: 'm1', name: 'Trajectory AI', type: 'Social LSTM', io: '(x,y,v) → 12 steps', lat: '14ms', status: 'LIVE', color: '#10B981' },
              { id: 'm2', name: 'Risk Evaluator', type: 'XGBoost', io: 'Trajectories → TTC', lat: '3ms', status: 'LIVE', color: '#EF4444' },
              { id: 'm3', name: 'CANI Network', type: 'Temporal CNN', io: 'Telemetry → Context', lat: '22ms', status: 'LIVE', color: '#A78BFA' },
              { id: 'm4', name: 'NSR Routing', type: 'Graph Attention', io: 'Map + Risk → Path', lat: '45ms', status: 'STANDBY', color: '#3B82F6' }
            ].map(model => (
              <GlassCard key={model.id} className="model-card" style={{ padding: '24px', background: 'rgba(10,12,20,0.5)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{ color: model.color, fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{model.type}</div>
                  <div style={{
                    fontSize: '10px', padding: '2px 6px', borderRadius: '4px', fontFamily: 'var(--font-mono)',
                    background: model.status === 'LIVE' ? 'rgba(16,185,129,0.1)' : 'rgba(107,114,128,0.1)',
                    color: model.status === 'LIVE' ? '#10B981' : '#9CA3AF',
                    border: `1px solid ${model.status === 'LIVE' ? 'rgba(16,185,129,0.3)' : 'rgba(107,114,128,0.3)'}`
                  }}>
                    {model.status === 'LIVE' ? '● ' : '○ '}{model.status}
                  </div>
                </div>
                <h3 style={{ fontSize: '18px', margin: '0 0 12px 0', color: 'var(--text0)', fontWeight: 400 }}>{model.name}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text2)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>I/O Format</span><span style={{ color: 'var(--text1)' }}>{model.io}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Latency</span><span style={{ color: 'var(--text1)' }}>{model.lat}</span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* ── 3. Core Visualization: Trajectory LSTM ── */}
        <section className="fade-up-3" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)', gap: '24px' }}>
          
          <GlassCard accentType="blue" style={{ padding: '32px' }}>
            <SectionHeader title="LSTM Prediction Core" subtitle="Encoding past kinematics to forecast multi-modal future states." badge="ONNX" />
            
            <div style={{ background: 'rgba(5,7,12,0.8)', borderRadius: '12px', padding: '40px', border: '1px solid rgba(139, 92, 246, 0.1)', position: 'relative', overflow: 'hidden' }}>
              {/* Architecture SVG Animation */}
              <svg width="100%" height="200" viewBox="0 0 600 200" style={{ display: 'block' }}>
                <defs>
                  <linearGradient id="pathGrad1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#10B981" stopOpacity="0.2"/><stop offset="100%" stopColor="#10B981" stopOpacity="1"/></linearGradient>
                  <linearGradient id="pathGrad2" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#3B82F6" stopOpacity="0.1"/><stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8"/></linearGradient>
                  <linearGradient id="pathGrad3" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#A78BFA" stopOpacity="0.1"/><stop offset="100%" stopColor="#A78BFA" stopOpacity="0.6"/></linearGradient>
                </defs>

                {/* Input sequence */}
                <g transform="translate(40, 100)">
                  {[0,1,2,3].map(i => (
                    <circle key={i} cx={i * 25} cy="0" r="4" fill="var(--text2)" opacity={0.3 + (i*0.2)} />
                  ))}
                  <text x="35" y="30" fill="var(--text2)" fontSize="12" fontFamily="var(--font-mono)" textAnchor="middle">t-4 to t</text>
                  <text x="35" y="-20" fill="var(--text1)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">[x, y, vx, vy]</text>
                </g>

                {/* LSTM Cell */}
                <g transform="translate(180, 50)">
                  <rect x="0" y="0" width="120" height="100" rx="8" fill="rgba(139, 92, 246, 0.05)" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="2" />
                  <text x="60" y="45" fill="var(--text0)" fontSize="16" fontWeight="bold" textAnchor="middle">LSTM</text>
                  <text x="60" y="65" fill="var(--text2)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">hidden_size: 64</text>
                  <circle cx="0" cy="50" r="6" fill="#A78BFA" style={{ animation: 'pulse-node 2s infinite' }} />
                  <circle cx="120" cy="50" r="6" fill="#A78BFA" style={{ animation: 'pulse-node 2s infinite 1s' }} />
                </g>

                {/* Output branching paths */}
                <g transform="translate(340, 100)">
                  {/* Lines */}
                  <path d="M0,0 Q80,-60 200,-70" fill="none" stroke="url(#pathGrad1)" strokeWidth="3" strokeLinecap="round" className="data-pipe" />
                  <path d="M0,0 Q80,0 180,10" fill="none" stroke="url(#pathGrad2)" strokeWidth="2" strokeDasharray="5,5" className="data-pipe" />
                  <path d="M0,0 Q80,50 160,80" fill="none" stroke="url(#pathGrad3)" strokeWidth="1" strokeDasharray="3,6" className="data-pipe" />
                  
                  {/* Endpoint dots */}
                  <circle cx="200" cy="-70" r="5" fill="#10B981" style={{ filter: 'drop-shadow(0 0 8px #10B981)' }}/>
                  <circle cx="180" cy="10" r="4" fill="#3B82F6" />
                  <circle cx="160" cy="80" r="3" fill="#A78BFA" />

                  {/* Labels */}
                  <text x="215" y="-66" fill="#10B981" fontSize="12" fontFamily="var(--font-mono)">P(a) 87%</text>
                  <text x="195" y="14" fill="#3B82F6" fontSize="12" fontFamily="var(--font-mono)">P(b) 11%</text>
                  <text x="175" y="84" fill="#A78BFA" fontSize="12" fontFamily="var(--font-mono)">P(c) 2%</text>
                </g>
              </svg>
            </div>
          </GlassCard>

          {/* Side panel: Live Metrics & Multi-modal list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <GlassCard style={{ padding: '24px' }}>
              <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text2)', marginBottom: '16px' }}>Network Performance</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <MetricBadge value={`${animatedADE}m`} label="ADE" colour="var(--teal)" />
                <MetricBadge value={`${animatedFDE}m`} label="FDE" colour="var(--blue)" />
                <MetricBadge value={`${animatedFPS}`} label="Inf/Sec" colour="var(--purple)" />
                <MetricBadge value="1.2M" label="Parameters" colour="var(--text1)" />
              </div>
            </GlassCard>

            <GlassCard style={{ padding: '24px', flex: 1, background: 'rgba(10,12,20,0.6)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text2)', marginBottom: '20px' }}>Multi-Modal Distribution</div>
              {[
                { label: 'Hypothesis A (Continue)', p: 87, c: '#10B981' },
                { label: 'Hypothesis B (Turn Left)', p: 11, c: '#3B82F6' },
                { label: 'Hypothesis C (Stop)', p: 2, c: '#A78BFA' }
              ].map((h, i) => (
                <div key={i} style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontFamily: 'var(--font-mono)', marginBottom: '6px' }}>
                    <span style={{ color: 'var(--text0)' }}>{h.label}</span>
                    <span style={{ color: h.c }}>{h.p}%</span>
                  </div>
                  <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ width: `${h.p}%`, height: '100%', background: h.c, boxShadow: `0 0 8px ${h.c}` }} />
                  </div>
                </div>
              ))}
            </GlassCard>
          </div>
        </section>

        {/* ── 4. Data Flow Pipeline & Code ── */}
        <section className="fade-up-4" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '24px' }}>
          
          {/* Pipeline */}
          <GlassCard style={{ padding: '32px', background: 'rgba(10,12,20,0.6)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <SectionHeader title="Deployment Pipeline" subtitle="From nuScenes dataset to edge inference." />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
              {[
                { step: '1', title: 'Data Ingestion', desc: 'nuScenes v1.0-mini extraction via nuscenes-devkit', icon: '📦' },
                { step: '2', title: 'Model Training', desc: 'PyTorch sequence-to-sequence LSTM (MSE Loss)', icon: '🧠' },
                { step: '3', title: 'ONNX Compilation', desc: 'Opset 14 export with constant folding enabled', icon: '⚡' },
                { step: '4', title: 'FastAPI Microservice', desc: 'CPUExecutionProvider inference over REST/WS', icon: '🚀' }
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', borderLeft: '2px solid rgba(139, 92, 246, 0.3)' }}>
                  <div style={{ fontSize: '20px' }}>{s.icon}</div>
                  <div>
                    <div style={{ fontSize: '14px', color: 'var(--text0)', fontWeight: 500, marginBottom: '4px' }}>{s.step}. {s.title}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text2)' }}>{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Code Snippet */}
          <GlassCard accentType="purple" style={{ padding: '32px', display: 'flex', flexDirection: 'column', background: 'rgba(10,12,20,0.6)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text2)' }}>Python Inference API</div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981' }} />
              </div>
            </div>
            
            <div style={{ 
              background: '#0d1117', borderRadius: '8px', padding: '24px', flex: 1, 
              fontFamily: 'var(--font-mono)', fontSize: '13px', lineHeight: 1.6,
              border: '1px solid rgba(255,255,255,0.05)', overflowX: 'auto', whiteSpace: 'pre'
            }}>
<div dangerouslySetInnerHTML={{ __html: `
<span style="color: #FF7B72">import</span> onnxruntime <span style="color: #FF7B72">as</span> ort
<span style="color: #FF7B72">import</span> numpy <span style="color: #FF7B72">as</span> np

<span style="color: #8B949E"># 1. Load optimized model</span>
session = ort.InferenceSession(
    <span style="color: #A5D6FF">"model/trajectory_model.onnx"</span>,
    providers=[<span style="color: #A5D6FF">"CPUExecutionProvider"</span>]
)

<span style="color: #8B949E"># 2. Extract kinematics buffer</span>
<span style="color: #FF7B72">def</span> <span style="color: #D2A8FF">predict_onnx</span>(history):
    inp = history_to_numpy(history) <span style="color: #8B949E"># (1, 8, 4)</span>
    out = session.run(<span style="color: #79C0FF">None</span>, {<span style="color: #A5D6FF">"input"</span>: inp})
    
    <span style="color: #8B949E"># 3. Return 12 future states</span>
    pred = out[<span style="color: #79C0FF">0</span>][<span style="color: #79C0FF">0</span>] <span style="color: #8B949E"># shape: (12, 2)</span>
    <span style="color: #FF7B72">return</span> reanchor_absolute(pred, history[<span style="color: #79C0FF">-1</span>])
`}} />
            </div>
          </GlassCard>

        </section>
      </div>
    </PageWrapper>
  );
}
