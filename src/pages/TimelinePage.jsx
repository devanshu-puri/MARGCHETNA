import React, { useState, useEffect, useRef } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/shared/GlassCard';

const PAGE_STYLES = `
@keyframes data-flow-v {
  from { stroke-dashoffset: 40; }
  to { stroke-dashoffset: 0; }
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(40px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes pulse-node {
  0% { box-shadow: 0 0 0 0 rgba(var(--accent-rgb), 0.7); }
  70% { box-shadow: 0 0 0 25px rgba(var(--accent-rgb), 0); }
  100% { box-shadow: 0 0 0 0 rgba(var(--accent-rgb), 0); }
}
@keyframes snake-bg {
  0% { background-position: 0% 0%; }
  100% { background-position: 100% 100%; }
}

.hero-bg {
  position: absolute;
  top: 0; left: 0; right: 0; height: 350px;
  background-image: radial-gradient(rgba(139, 92, 246, 0.15) 1px, transparent 1px);
  background-size: 40px 40px;
  animation: snake-bg 30s linear infinite;
  z-index: -1;
  mask-image: linear-gradient(to bottom, black 40%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, black 40%, transparent 100%);
}

.timeline-container {
  position: relative;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 100px 0 200px 0;
}

/* The curved SVG line wrapper */
.svg-tracer {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 200px;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.timeline-item-wrapper {
  position: relative;
  width: 100%;
  padding-bottom: 250px;
  display: flex;
  justify-content: center;
  z-index: 2;
}

.timeline-card {
  width: 450px;
  opacity: 0.3;
  transform: translateY(40px) scale(0.9);
  transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
  position: relative;
}

/* Alternate Left / Right Layout based on exact CSS classes */
.align-left {
  justify-content: flex-start;
  padding-right: 50%;
}
.align-right {
  justify-content: flex-end;
  padding-left: 50%;
}

.timeline-card.is-active {
  opacity: 1;
  transform: translateY(0) scale(1);
}
.timeline-card.is-active .card-inner {
  box-shadow: 0 20px 50px rgba(0,0,0,0.6);
  border-color: rgba(var(--accent-rgb), 0.5);
  background: rgba(var(--accent-rgb), 0.08);
}

.node {
  position: absolute;
  top: 50px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #0d1117;
  border: 4px solid rgb(var(--accent-rgb));
  z-index: 10;
  transition: all 0.5s ease;
  transform: scale(0.5);
  opacity: 0.5;
}

.align-left .node { right: -12px; }
.align-right .node { left: -12px; }

.timeline-card.is-active .node {
  transform: scale(1.2);
  opacity: 1;
  background: rgb(var(--accent-rgb));
  animation: pulse-node 2s infinite;
}

/* Custom RGB mapping for dynamic vars */
[data-accent="purple"] { --accent-rgb: 139, 92, 246; }
[data-accent="blue"]   { --accent-rgb: 59, 130, 246; }
[data-accent="teal"]   { --accent-rgb: 20, 184, 166; }
[data-accent="orange"] { --accent-rgb: 249, 115, 22; }
[data-accent="red"]    { --accent-rgb: 239, 68, 68; }
`;

const PHASES = [
  {
    phase: 1,
    title: 'Data Acquisition',
    accent: 'purple',
    icon: '🛰️',
    bullets: ['nuScenes v1.0 dataset ingestion', 'High-fidelity Sensor fusion (GPS, IMU, LiDAR)'],
    visual: 'Sensors → Extracted Kinematics'
  },
  {
    phase: 2,
    title: 'Distributed Model Training',
    accent: 'blue',
    icon: '🧠',
    bullets: ['Social LSTM trajectory architecture engineered', 'Velocity and coordinate vector optimization', 'MSE Loss minimization hitting ADE 1.31 / FDE 2.40'],
    visual: 'Sequence(8) → PyTorch LSTM(64) → Sequence(12)'
  },
  {
    phase: 3,
    title: 'Edge Deployment Engine',
    accent: 'teal',
    icon: '⚡',
    bullets: ['PyTorch (.pth) compiled to ONNX execution graph', 'Constants folding & dynamic batch sizes enabled', 'FastAPI microservice edge serving integrated'],
    visual: 'Weights → Graph Compilation → C++ Execution Provider'
  },
  {
    phase: 4,
    title: 'Real-Time React Ecosystem',
    accent: 'orange',
    icon: '📡',
    bullets: ['React + Vite high-performance Glassmorphism UI', 'V2N traffic simulation running on event-loops', 'Millisecond telemetry payload streaming'],
    visual: 'REST Engine → WebSockets → React Hooks'
  },
  {
    phase: 5,
    title: 'Social Artificial Intelligence',
    accent: 'red',
    icon: '🛡️',
    bullets: ['K=3 Multi-modal probability branch networks', 'Live TTC (Time-To-Collision) overlap risk scoring', 'Ego-awareness and social agent interaction computed dynamically'],
    visual: 'Kinematics → Social Graph Analysis → Collision Alerting'
  }
];

export default function TimelinePage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activePhases, setActivePhases] = useState(new Set());
  const itemRefs = useRef([]);
  const pathRef = useRef(null);
  const [pathLength, setPathLength] = useState(1000);

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, []);

  // Calculate generic scroll percentage logic
  const handleScroll = () => {
    // 1:1 Scroll Math
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    const scrollPosition = Math.max(0, window.scrollY);
    const progress = Math.min(1, scrollPosition / totalHeight);
    setScrollProgress(progress);
    
    // Check if phases are in intersection
    const newActive = new Set();
    itemRefs.current.forEach((el, index) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const triggerPoint = window.innerHeight * 0.8; // 80% from top
      if (rect.top < triggerPoint) {
         newActive.add(index);
      }
    });
    setActivePhases(newActive);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Init
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <PageWrapper>
      <style>{PAGE_STYLES}</style>
      <div className="hero-bg" />

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '60px 20px', position: 'relative' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px', animation: 'fade-up 0.8s ease-out' }}>
          <h1 className="text-neon" style={{ fontSize: '72px', margin: '0 0 16px', letterSpacing: '-0.04em' }}>
             Evolution
          </h1>
          <p style={{ fontSize: '20px', color: 'var(--text1)', fontWeight: 300, margin: 0 }}>
             Scrolling through the edge computing timeline.
          </p>
        </div>

        {/* Layout Grid: Timeline Left | Info Right */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 400px)', gap: '64px' }}>
          
          {/* The Snake Core Timeline */}
          <div className="timeline-container" style={{ padding: '0 0 100px 0' }}>
              
             {/* Crazy SVG background curve */}
             <svg className="svg-tracer" viewBox="0 0 100 1000" preserveAspectRatio="none">
               <defs>
                 <linearGradient id="neonGradient" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="0%" stopColor="#8b5cf6" />
                   <stop offset="25%" stopColor="#3b82f6" />
                   <stop offset="50%" stopColor="#14b8a6" />
                   <stop offset="75%" stopColor="#f97316" />
                   <stop offset="100%" stopColor="#ef4444" />
                 </linearGradient>
               </defs>
               <path 
                 d="M50,0 Q90,50 50,200 T50,400 T50,600 T50,800 T50,1000" 
                 fill="none" 
                 stroke="rgba(255,255,255,0.05)" 
                 strokeWidth="2" 
                 vectorEffect="non-scaling-stroke"
               />
               <path 
                 ref={pathRef}
                 d="M50,0 Q90,50 50,200 T50,400 T50,600 T50,800 T50,1000" 
                 fill="none" 
                 stroke="url(#neonGradient)" 
                 strokeWidth="4" 
                 strokeDasharray={pathLength}
                 strokeDashoffset={pathLength - (scrollProgress * pathLength)}
                 vectorEffect="non-scaling-stroke"
                 style={{ transition: 'stroke-dashoffset 0.1s linear' }}
               />
             </svg>

             {PHASES.map((phase, idx) => {
               const isActive = activePhases.has(idx);
               const isLeft = idx % 2 === 0;

               return (
                 <div 
                   key={phase.phase} 
                   ref={el => itemRefs.current[idx] = el}
                   className={`timeline-item-wrapper ${isLeft ? 'align-left' : 'align-right'}`}
                   style={{ paddingBottom: '160px' }}
                 >
                    <div className={`timeline-card ${isActive ? 'is-active' : ''}`} data-accent={phase.accent} style={{ width: '400px' }}>
                       <div className="node" />

                       <GlassCard 
                         className="card-inner"
                         style={{ 
                           padding: '32px', 
                           background: 'rgba(10,12,20,0.6)',
                           borderColor: 'rgba(255,255,255,0.05)',
                           transition: 'all 0.5s ease',
                           marginLeft: isLeft ? '0' : '24px',
                           marginRight: isLeft ? '24px' : '0'
                         }}
                       >
                         <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
                            <span style={{ fontSize: '32px' }}>{phase.icon}</span>
                            <div>
                              <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', color: `rgb(var(--accent-rgb))`, fontFamily: 'var(--font-mono)' }}>
                                Milestone - 0{phase.phase}
                              </div>
                              <h3 style={{ fontSize: '22px', margin: '4px 0 0', color: 'var(--text0)', fontWeight: 300, letterSpacing: '-0.02em' }}>
                                {phase.title}
                              </h3>
                            </div>
                         </div>

                         <ul style={{ margin: 0, paddingLeft: '24px', color: 'var(--text1)', lineHeight: 1.8, fontSize: '14px' }}>
                            {phase.bullets.map((b, i) => <li key={i}>{b}</li>)}
                         </ul>

                         <div style={{ 
                           marginTop: '24px', padding: '12px', background: 'rgba(0,0,0,0.5)', 
                           borderRadius: '8px', border: `1px solid rgba(var(--accent-rgb), 0.3)`,
                           fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text2)',
                           wordBreak: 'break-word'
                         }}>
                           <span style={{ color: `rgb(var(--accent-rgb))`, fontWeight: 'bold' }}>PROC &gt;</span> {phase.visual}
                         </div>
                       </GlassCard>
                    </div>
                 </div>
               );
             })}
          </div>

          {/* ── Right Side Panel: Visuals & Metrics ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', paddingTop: '60px' }}>
            
            {/* 3. Data Pipeline Visual */}
            <GlassCard style={{ padding: '32px', background: 'rgba(10,12,20,0.6)' }}>
              <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text2)', marginBottom: '24px' }}>
                Architecture Flow
              </div>
              <svg width="100%" height="280" viewBox="0 0 200 280">
                 <defs>
                   <linearGradient id="pipeG" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="rgba(139,92,246,0.1)"/>
                     <stop offset="100%" stopColor="rgba(139,92,246,0.8)"/>
                   </linearGradient>
                 </defs>
                 
                 {['Sensors & DB', 'LSTM Training', 'ONNX Engine', 'FastAPI Serve', 'React UI'].map((label, i) => (
                   <g key={i} transform={`translate(100, ${30 + i * 55})`}>
                     {i > 0 && (
                       <path d="M0,-40 L0,-15" fill="none" stroke="url(#pipeG)" strokeWidth="3" className="data-pipe-v" />
                     )}
                     <rect x="-70" y="-15" width="140" height="30" rx="8" fill="rgba(139,92,246,0.05)" stroke="rgba(139,92,246,0.3)" />
                     <text x="0" y="4" fill="var(--text1)" fontSize="12" fontFamily="var(--font-mono)" textAnchor="middle">{label}</text>
                   </g>
                 ))}
              </svg>
            </GlassCard>

            {/* 4. Performance Metrics Progression */}
            <GlassCard style={{ padding: '32px', background: 'rgba(10,12,20,0.6)' }}>
              <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text2)', marginBottom: '20px' }}>
                Performance Scaling
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'var(--font-mono)', marginBottom: '4px', color: 'var(--text1)' }}>
                    <span>Initial Loss (MSE)</span> <span style={{color: 'var(--red)'}}>2.84</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'var(--font-mono)', marginBottom: '8px', color: 'var(--text0)' }}>
                    <span>Optimized Loss</span> <span style={{color: 'var(--teal)'}}>0.62</span>
                  </div>
                  <div style={{ height: '3px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
                    <div style={{ width: '80%', height: '100%', background: 'linear-gradient(to right, var(--red), var(--teal))', borderRadius: '2px' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'var(--font-mono)', marginBottom: '4px', color: 'var(--text1)' }}>
                    <span>Base Inference Latency</span> <span style={{color: 'var(--red)'}}>85ms</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'var(--font-mono)', marginBottom: '8px', color: 'var(--text0)' }}>
                    <span>ONNX Edge Inference</span> <span style={{color: 'var(--teal)'}}>14ms</span>
                  </div>
                  <div style={{ height: '3px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
                    <div style={{ width: '85%', height: '100%', background: 'linear-gradient(to right, var(--red), var(--teal))', borderRadius: '2px' }} />
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* 5. Key Milestones */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[
                { label: 'First Working Model', val: 'Epoch #10' },
                { label: 'ONNX Deployment', val: 'Opset 14' },
                { label: 'Real-Time Integration', val: 'FastAPI WS' },
                { label: 'Multi-Modal Release', val: 'K=3 Paths' }
              ].map((m, i) => (
                <GlassCard key={i} style={{ padding: '16px', background: 'rgba(10,12,20,0.6)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--text2)', marginBottom: '4px' }}>Milestone</div>
                  <div style={{ fontSize: '13px', color: 'var(--text0)', fontWeight: 500, marginBottom: '8px' }}>{m.label}</div>
                  <div style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--purple)' }}>{m.val}</div>
                </GlassCard>
              ))}
            </div>
            
          </div>
        </div>

      </div>
    </PageWrapper>
  );
}
