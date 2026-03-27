import React, { useMemo } from 'react';
import GlassCard from '../shared/GlassCard';
import MetricBadge from '../shared/MetricBadge';
import PlaceholderSlot from '../shared/PlaceholderSlot';
import { useTrajectory, STATUS } from '../../hooks/useTrajectory';

// ── SVG coordinate helpers ─────────────────────────────────────────────────
const SVG_W = 340;
const SVG_H = 160;
const PAD   = 14;

function normalizePoints(allPoints, svgW, svgH, pad) {
  if (!allPoints.length) return () => ({ px: svgW / 2, py: svgH / 2 });
  const xs = allPoints.map(p => p.x);
  const ys = allPoints.map(p => p.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const rangeX = maxX - minX || 0.001;
  const rangeY = maxY - minY || 0.001;
  return (p) => ({
    px: pad + ((p.x - minX) / rangeX) * (svgW - 2 * pad),
    py: (svgH - pad) - ((p.y - minY) / rangeY) * (svgH - 2 * pad),
  });
}

function toPolyline(pts) {
  return pts.map(p => `${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(' ');
}

// ── Status badge config ────────────────────────────────────────────────────
const STATUS_CONFIG = {
  [STATUS.LIVE]:  { label: '● LIVE',  bg: 'rgba(16,185,129,0.15)', color: '#10B981', border: 'rgba(16,185,129,0.35)' },
  [STATUS.MOCK]:  { label: '○ MOCK',  bg: 'rgba(139,92,246,0.12)', color: '#A78BFA', border: 'rgba(139,92,246,0.25)' },
  [STATUS.ERROR]: { label: '✕ ERROR', bg: 'rgba(239,68,68,0.12)',  color: '#EF4444', border: 'rgba(239,68,68,0.3)'  },
};

// ── CSS keyframes injected once ────────────────────────────────────────────
const PULSE_STYLE = `
@keyframes pulse-risk {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.6; transform: scale(1.5); }
}
@keyframes glow-line {
  0%, 100% { filter: drop-shadow(0 0 2px #EF4444); }
  50%       { filter: drop-shadow(0 0 6px #EF4444cc); }
}
`;

// ── Component ──────────────────────────────────────────────────────────────
export default function TrajectoryPanel() {
  const { agents, metrics, status, atRisk, trajectoryData } = useTrajectory();

  // Use live agents[] when available; fall back to legacy predictions[] shape
  const liveAgents = agents.length > 0 ? agents : (trajectoryData.predictions || []);
  const { ade, fde } = metrics;

  // Build flat point list for coordinate normalisation
  const allPoints = useMemo(() => {
    return liveAgents.flatMap(agent => {
      const predictions = agent.predictions || agent.paths || [];
      return predictions.flatMap(path =>
        Array.isArray(path) ? path : (path.points || [])
      );
    });
  }, [liveAgents]);

  const toSVG = useMemo(() =>
    normalizePoints(allPoints, SVG_W, SVG_H, PAD),
  [allPoints]);

  const statusCfg = STATUS_CONFIG[status] || STATUS_CONFIG[STATUS.MOCK];

  return (
    <>
      {/* Inject pulse keyframes once */}
      <style>{PULSE_STYLE}</style>

      <GlassCard accentType="blue" style={{ padding: '24px' }}>

        {/* ── Header ── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <h3 style={{ margin: 0 }}>Trajectory Prediction</h3>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {/* LIVE / MOCK / ERROR badge */}
            <span style={{
              fontSize: '12px', padding: '3px 10px', borderRadius: '4px',
              fontFamily: 'var(--font-mono)', fontWeight: 700,
              background: statusCfg.bg, color: statusCfg.color,
              border: `1px solid ${statusCfg.border}`,
              transition: 'all 0.4s ease',
            }}>
              {statusCfg.label}
            </span>
            <span className="font-mono" style={{
              fontSize: '12px', padding: '3px 8px',
              background: 'rgba(20,184,166,0.1)', color: 'var(--teal)',
              border: '1px solid rgba(20,184,166,0.2)', borderRadius: '4px',
            }}>
              PS1 · Social LSTM
            </span>
          </div>
        </div>

        {/* ── Metrics ── */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '18px' }}>
          <MetricBadge value={ade.toFixed(2) + 'm'} label="ADE"    colour="var(--teal)"   />
          <MetricBadge value={fde.toFixed(2) + 'm'} label="FDE"    colour="var(--blue)"   />
          <MetricBadge value={liveAgents.length}     label="Agents" colour="var(--orange)" />
          <MetricBadge
            value={atRisk.length || liveAgents.filter(a => a.collision_risk).length}
            label="At Risk"
            colour="var(--red)"
          />
        </div>

        {/* ── SVG Trajectory Canvas ── */}
        <div style={{
          background: 'rgba(10,10,20,0.65)', borderRadius: '10px',
          border: '1px solid rgba(221,214,254,0.08)',
          marginBottom: '16px', overflow: 'hidden',
          position: 'relative',
        }}>
          <svg width="100%" viewBox={`0 0 ${SVG_W} ${SVG_H}`} style={{ display: 'block' }}>
            <defs>
              <filter id="glow-red">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="glow-green">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {liveAgents.map((agent) => {
              const isRisk    = agent.collision_risk;
              const color     = isRisk ? '#EF4444' : '#10B981';
              const filterId  = isRisk ? 'glow-red' : 'glow-green';

              // Handle both API shape (predictions: [[{x,y}]]) and legacy shape (paths: [{points}])
              const paths = (agent.predictions || []).map(p =>
                Array.isArray(p) ? p : (p.points || [])
              );
              if (!paths.length && agent.paths) {
                paths.push(...agent.paths.map(p => p.points || []));
              }

              return paths.map((pathPoints, pathIdx) => {
                const pts = pathPoints.map(toSVG);
                if (pts.length < 2) return null;
                const isPrimary = pathIdx === 0;

                return (
                  <g key={`${agent.id}-p${pathIdx}`}
                    style={isRisk && isPrimary ? { animation: 'glow-line 1.5s ease-in-out infinite' } : {}}>

                    {/* Trajectory polyline */}
                    <polyline
                      points={toPolyline(pts)}
                      fill="none"
                      stroke={color}
                      strokeWidth={isPrimary ? (isRisk ? 2.5 : 2) : 1}
                      strokeOpacity={isPrimary ? 0.9 : 0.3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={isPrimary ? 'none' : '5,3'}
                      filter={isPrimary ? `url(#${filterId})` : undefined}
                    />

                    {/* Start dot — pulsing if risk */}
                    {isPrimary && (
                      <circle cx={pts[0].px} cy={pts[0].py}
                        r={isRisk ? 5 : 4} fill={color} fillOpacity={0.95}
                        style={isRisk ? { animation: 'pulse-risk 1.2s ease-in-out infinite', transformOrigin: `${pts[0].px}px ${pts[0].py}px` } : {}}
                      />
                    )}

                    {/* End dot */}
                    {isPrimary && (
                      <circle cx={pts[pts.length-1].px} cy={pts[pts.length-1].py}
                        r={3} fill="none" stroke={color} strokeWidth={1.5} strokeOpacity={0.6}
                      />
                    )}
                  </g>
                );
              });
            })}
          </svg>

          {/* Overlay: no data state */}
          {liveAgents.length === 0 && (
            <div style={{
              position: 'absolute', inset: 0, display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              color: 'var(--text2)', fontSize: '13px', fontFamily: 'var(--font-mono)',
            }}>
              Awaiting trajectory data…
            </div>
          )}
        </div>

        {/* ── Agent list ── */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
          <div style={{ fontSize: '13px', color: 'var(--text1)', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 600, letterSpacing: '0.05em' }}>
            Live Predictions
          </div>
          {liveAgents.slice(0, 5).map((agent) => {
            const isRisk = agent.collision_risk;
            return (
              <div key={agent.id} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '7px 8px', marginBottom: '2px', borderRadius: '6px',
                background: isRisk ? 'rgba(239,68,68,0.06)' : 'transparent',
                border: isRisk ? '1px solid rgba(239,68,68,0.15)' : '1px solid transparent',
                transition: 'all 0.3s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '9px', height: '9px', borderRadius: '50%',
                    background: isRisk ? 'var(--red)' : 'var(--green)',
                    boxShadow: `0 0 ${isRisk ? '8px' : '4px'} ${isRisk ? '#EF4444' : '#10B981'}`,
                    animation: isRisk ? 'pulse-risk 1.4s ease-in-out infinite' : 'none',
                  }} />
                  <span className="font-mono" style={{ fontSize: '14px', color: 'var(--text0)' }}>
                    {agent.id}
                  </span>
                  {isRisk && (
                    <span style={{
                      fontSize: '11px', padding: '1px 6px', background: 'rgba(239,68,68,0.2)',
                      color: '#EF4444', borderRadius: '4px', fontFamily: 'var(--font-mono)',
                    }}>RISK</span>
                  )}
                </div>
                <span className="font-mono" style={{ fontSize: '12px', color: 'var(--text2)' }}>
                  {(agent.predictions || agent.paths || []).length} path{(agent.predictions?.length || agent.paths?.length || 0) !== 1 ? 's' : ''}
                </span>
              </div>
            );
          })}
        </div>

        {/* ── WebSocket upgrade slot ── */}
        <PlaceholderSlot
          label="UPGRADE: WebSocket ws://localhost:8000/ws/trajectory"
          codeHint="useWebSocket(url, (data) => setAgents(data.agents))"
          colour="var(--teal)"
        />
      </GlassCard>
    </>
  );
}
