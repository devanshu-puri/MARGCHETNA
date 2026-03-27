import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/shared/GlassCard';

const PAGE_STYLES = `
@keyframes pulse-ring {
  0% { transform: scale(0.8); opacity: 0.5; }
  50% { transform: scale(1); opacity: 1; }
  100% { transform: scale(0.8); opacity: 0.5; }
}
@keyframes flash-line {
  0% { opacity: 0.2; }
  50% { opacity: 1; }
  100% { opacity: 0.2; }
}

.harman-hero-bg {
  position: absolute;
  top: 0; left: 0; right: 0; height: 500px;
  background: radial-gradient(circle at center, rgba(30, 58, 138, 0.15) 0%, transparent 70%);
  z-index: -1;
  pointer-events: none;
}

.integration-box {
  padding: 16px;
  background: rgba(10, 15, 30, 0.8);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 8px;
  text-align: center;
  position: relative;
  z-index: 2;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text0);
}

.flow-arrow {
  animation: flash-line 2s infinite;
  stroke: rgba(59, 130, 246, 0.8);
  stroke-width: 2;
  fill: none;
  stroke-dasharray: 6 6;
}
`;

export default function HarmanPage() {
  return (
    <PageWrapper>
      <style>{PAGE_STYLES}</style>
      <div className="harman-hero-bg" />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px', position: 'relative' }}>
        
        {/* 1. Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: '80px', animation: 'fade-up 0.8s ease-out' }}>
          <div style={{ 
            display: 'inline-block', 
            padding: '6px 16px', 
            borderRadius: '20px', 
            background: 'rgba(59,130,246,0.1)', 
            border: '1px solid rgba(59,130,246,0.3)',
            color: '#60A5FA',
            letterSpacing: '0.1em',
            fontSize: '12px',
            textTransform: 'uppercase',
            marginBottom: '20px'
          }}>
            Ready Connect · Ready Aware · Ready Edge
          </div>
          <h1 className="text-neon" style={{ fontSize: '64px', margin: '0 0 16px', letterSpacing: '-0.03em', color: '#fff' }}>
            Harman Ignite Integration
          </h1>
          <p style={{ fontSize: '22px', color: 'var(--text1)', fontWeight: 300, margin: 0, maxWidth: '800px', marginInline: 'auto' }}>
            Bridging AI Mobility with Production Automotive Systems
          </p>
        </div>

        {/* 2. Harman Ecosystem Grid */}
        <div style={{ marginBottom: '80px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 500, marginBottom: '32px', color: 'var(--text0)', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            Ecosystem Modules
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            
            <GlassCard style={{ padding: '32px', borderTop: '3px solid #3B82F6' }}>
              <div style={{ fontSize: '20px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>Ready Connect</div>
              <ul style={{ paddingLeft: '20px', margin: 0, color: 'var(--text1)', fontSize: '15px', lineHeight: 1.8 }}>
                <li><strong>Role:</strong> Connectivity (4G/5G)</li>
                <li><strong>Integration:</strong> API + OTA updates</li>
                <li><strong>Value:</strong> Continuous data flow</li>
              </ul>
            </GlassCard>

            <GlassCard style={{ padding: '32px', borderTop: '3px solid #EF4444' }}>
              <div style={{ fontSize: '20px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>Ready Aware</div>
              <ul style={{ paddingLeft: '20px', margin: 0, color: 'var(--text1)', fontSize: '15px', lineHeight: 1.8 }}>
                <li><strong>Role:</strong> V2N safety alerts</li>
                <li><strong>Integration:</strong> Collision + wrong-way alerts</li>
                <li><strong>Value:</strong> Real-time hazard broadcast</li>
              </ul>
            </GlassCard>

            <GlassCard style={{ padding: '32px', borderTop: '3px solid #8B5CF6' }}>
              <div style={{ fontSize: '20px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>Ready Engage & Luna</div>
              <ul style={{ paddingLeft: '20px', margin: 0, color: 'var(--text1)', fontSize: '15px', lineHeight: 1.8 }}>
                <li><strong>Role:</strong> Voice assistant</li>
                <li><strong>Integration:</strong> Context-aware alerts</li>
                <li><strong>Example:</strong> "Pedestrian ahead — slowing down"</li>
              </ul>
            </GlassCard>

            <GlassCard style={{ padding: '32px', borderTop: '3px solid #10B981' }}>
              <div style={{ fontSize: '20px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>Ready Edge</div>
              <ul style={{ paddingLeft: '20px', margin: 0, color: 'var(--text1)', fontSize: '15px', lineHeight: 1.8 }}>
                <li><strong>Role:</strong> Edge computing</li>
                <li><strong>Integration:</strong> ONNX model runs locally</li>
                <li><strong>Value:</strong> Ultra-low latency (&lt;20ms)</li>
              </ul>
            </GlassCard>

            <GlassCard style={{ padding: '32px', borderTop: '3px solid #F59E0B' }}>
              <div style={{ fontSize: '20px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>LIVS Platform</div>
              <ul style={{ paddingLeft: '20px', margin: 0, color: 'var(--text1)', fontSize: '15px', lineHeight: 1.8 }}>
                <li><strong>Role:</strong> Fleet analytics</li>
                <li><strong>Integration:</strong> Dashboard + heatmaps</li>
                <li><strong>Value:</strong> City-scale intelligent insights</li>
              </ul>
            </GlassCard>

          </div>
        </div>

        {/* 3. Integration Flow Diagram */}
        <div style={{ marginBottom: '80px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 500, marginBottom: '32px', color: 'var(--text0)', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            Integration Architecture Flow
          </h2>
          <GlassCard style={{ padding: '60px 40px', background: 'rgba(10, 15, 30, 0.4)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 2 }}>
              
              <div className="integration-box" style={{ width: '180px' }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>🚗</div>
                Ego Vehicle<br/>(Sensors)
              </div>

              <div className="integration-box" style={{ width: '180px', borderColor: '#10B981', boxShadow: '0 0 20px rgba(16,185,129,0.2)' }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>⚡</div>
                Ready Edge AI<br/>(ONNX LSTM)
              </div>

              <div className="integration-box" style={{ width: '180px', borderColor: '#3B82F6', boxShadow: '0 0 20px rgba(59,130,246,0.2)' }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>☁️</div>
                Harman Cloud<br/>(Ready Connect)
              </div>

              <div className="integration-box" style={{ width: '180px', borderColor: '#EF4444', boxShadow: '0 0 20px rgba(239,68,68,0.2)' }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>📡</div>
                Other Vehicles<br/>(Ready Aware alerts)
              </div>

            </div>

            {/* Connecting Arrows */}
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}>
              <path className="flow-arrow" d="M 220 110 L 320 110" />
              <path className="flow-arrow" d="M 500 110 L 600 110" style={{ animationDelay: '0.5s' }} />
              <path className="flow-arrow" d="M 780 110 L 880 110" style={{ stroke: 'rgba(239,68,68,0.8)', animationDelay: '1s' }} />
            </svg>
          </GlassCard>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '40px', marginBottom: '80px' }}>
          
          {/* 4. Live Use Case Simulation */}
          <GlassCard style={{ padding: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(239,68,68,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>🚨</div>
              <h3 style={{ margin: 0, fontSize: '22px', fontWeight: 500 }}>Live Use Case Simulation</h3>
            </div>
            <div style={{ fontSize: '18px', color: 'var(--text0)', marginBottom: '16px' }}>Scenario: <strong>Wrong-Way Detection</strong></div>
            <ul style={{ paddingLeft: '20px', margin: 0, color: 'var(--text1)', fontSize: '15px', lineHeight: 2 }}>
              <li>Ego Vehicle detects anomaly in immediate path using local sensors.</li>
              <li>Sends highly-compressed trajectory alert via <strong>Ready Aware</strong> protocol.</li>
              <li>Nearby vehicles instantly receive V2N warning to dynamically reroute.</li>
            </ul>
          </GlassCard>

          {/* 5. Bengaluru Context Section */}
          <GlassCard style={{ padding: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(245,158,11,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>🇮🇳</div>
              <h3 style={{ margin: 0, fontSize: '22px', fontWeight: 500 }}>The Bengaluru Context</h3>
            </div>
            <div style={{ fontSize: '15px', color: 'var(--text1)', lineHeight: 1.8, marginBottom: '20px' }}>
               Why extreme edge + robust connectivity matters here:
            </div>
            <ul style={{ paddingLeft: '20px', margin: 0, color: 'var(--text1)', fontSize: '15px', lineHeight: 2 }}>
              <li><strong>Dense Traffic:</strong> Non-linear agent movement requires fast (local) risk modeling.</li>
              <li><strong>Two-Wheelers:</strong> Sudden path anomalies must be shared via V2N instantly.</li>
              <li><strong>Network Issues:</strong> Cellular dead-zones mandate independent <strong>Ready Edge</strong> autonomy.</li>
            </ul>
          </GlassCard>

        </div>

        {/* 6. Production Readiness & 7. Competitive Advantage */}
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 500, marginBottom: '32px', color: 'var(--text0)', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            Deployment Excellence
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 300px) minmax(0, 1fr)', gap: '40px' }}>
            
            {/* 6. Production Readiness */}
            <GlassCard style={{ padding: '32px', background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.2)' }}>
               <h3 style={{ margin: '0 0 20px', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                 <div style={{ width:'10px', height:'10px', borderRadius:'50%', background:'#10B981', boxShadow:'0 0 10px #10B981' }} />
                 Production Ready
               </h3>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                 <div style={{ padding: '12px', background: 'rgba(0,0,0,0.4)', borderRadius: '8px', fontSize: '14px', color:'var(--text1)' }}>✓ Edge AI Deployed independently</div>
                 <div style={{ padding: '12px', background: 'rgba(0,0,0,0.4)', borderRadius: '8px', fontSize: '14px', color:'var(--text1)' }}>✓ Cloud Scalable telemetry drops</div>
                 <div style={{ padding: '12px', background: 'rgba(0,0,0,0.4)', borderRadius: '8px', fontSize: '14px', color:'var(--text1)' }}>✓ Safe failover: Works 100% Offline</div>
               </div>
            </GlassCard>

            {/* 7. Competitive Advantage Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text0)', marginBottom: '8px' }}>AI + Connectivity</div>
                <div style={{ fontSize: '14px', color: 'var(--text2)' }}>Synergizing physical sensing with V2X cloud streaming.</div>
              </div>
              <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text0)', marginBottom: '8px' }}>Real-time Risk Prediction</div>
                <div style={{ fontSize: '14px', color: 'var(--text2)' }}>Local inferencing guarantees protective alerts before collision.</div>
              </div>
              <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text0)', marginBottom: '8px' }}>Complete V2N Integration</div>
                <div style={{ fontSize: '14px', color: 'var(--text2)' }}>Data structures built exactly for Harman Ignite standards.</div>
              </div>
              <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text0)', marginBottom: '8px' }}>Edge-First Design</div>
                <div style={{ fontSize: '14px', color: 'var(--text2)' }}>No reliance on 5G for braking; logic lives close to the metal.</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </PageWrapper>
  );
}
