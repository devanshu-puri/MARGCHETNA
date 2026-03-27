import React, { useState, useMemo } from 'react';
import DeckGL from '@deck.gl/react';
import { ScatterplotLayer, PathLayer } from '@deck.gl/layers';
import { Map } from 'react-map-gl/maplibre';
import LayerToggles from './LayerToggles';
import { useVehicles } from '../../hooks/useVehicles';
import { useTrajectory } from '../../hooks/useTrajectory';
import { MOCK_SIGNAL_GRID, MOCK_PEDESTRIANS } from '../../mock';

const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

const INITIAL_VIEW_STATE = {
  longitude: 77.5946,
  latitude:  12.9716,
  zoom:      16,
  pitch:     45,
  bearing:   0,
};

// Convert API agents[] → PathLayer data format
function agentsToPathData(agents) {
  return agents.flatMap(agent => {
    const isRisk = agent.collision_risk;
    const paths  = agent.predictions || [];

    return paths.map((pathPoints, idx) => {
      const points = Array.isArray(pathPoints) ? pathPoints : (pathPoints.points || []);
      return {
        agentId: agent.id,
        points:  points.map(pt => [pt.y, pt.x]),  // deck.gl: [lon, lat]
        isRisk,
        isPrimary: idx === 0,
      };
    });
  });
}

export default function MapEngine({ layersToggled, setLayersToggled }) {
  const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);
  const { vehicles }         = useVehicles();
  const { agents, isLive, trajectoryData } = useTrajectory();

  // Build trajectory path data: live agents first, fall back to mock
  const trajectoryPaths = useMemo(() => {
    if (isLive && agents.length > 0) {
      return agentsToPathData(agents);
    }
    // Legacy mock format fallback
    return (trajectoryData.predictions || []).flatMap(agent =>
      (agent.paths || []).map((p, idx) => ({
        agentId:   agent.id,
        points:    (p.points || []).map(pt => [pt.y, pt.x]),
        isRisk:    p.risk === 'high',
        isPrimary: idx === 0,
      }))
    );
  }, [agents, isLive, trajectoryData]);

  const layers = [
    // ── Vehicles ──────────────────────────────────────────────────────────
    layersToggled.vehicleLayer && new ScatterplotLayer({
      id:   'vehicles',
      data: vehicles,
      getPosition:  d => [d.lon, d.lat],
      getFillColor: d => d.id === 'VH-07' ? [255, 77, 106] : [0, 212, 255],
      getRadius:    d => d.id === 'VH-07' ? 12 : 8,
      radiusUnits:  'pixels',
      stroked:      true,
      getLineColor: [255, 255, 255],
      lineWidthMinPixels: 1,
      updateTriggers: { getPosition: vehicles },
    }),

    // ── Pedestrians ───────────────────────────────────────────────────────
    layersToggled.pedestrianLayer && new ScatterplotLayer({
      id:   'pedestrians',
      data: MOCK_PEDESTRIANS,
      getPosition:  d => [d.lon, d.lat],
      getFillColor: [255, 155, 61],
      getRadius:    4,
      radiusUnits:  'pixels',
    }),

    // ── Trajectory paths (live or mock) ───────────────────────────────────
    layersToggled.trajectoryLayer && new PathLayer({
      id:   'trajectories',
      data: trajectoryPaths,
      getPath:  d => d.points,
      getColor: d => {
        if (d.isRisk) {
          // Primary path: bright red; alternate hypotheses: muted red
          return d.isPrimary ? [255, 60, 80, 220] : [255, 60, 80, 80];
        }
        // Safe: cyan-green; alternate: muted
        return d.isPrimary ? [0, 229, 195, 200] : [0, 229, 195, 70];
      },
      getWidth: d => {
        if (d.isRisk && d.isPrimary) return 4;
        if (d.isPrimary)             return 2.5;
        return 1.2;
      },
      widthUnits:      'pixels',
      capRounded:      true,
      jointRounded:    true,
      updateTriggers: { getColor: [isLive, agents], getPath: [agents] },
    }),

    // ── Collision risk ScatterplotLayer (glowing dots on risk agents) ─────
    layersToggled.trajectoryLayer && isLive && agents.filter(a => a.collision_risk).length > 0 &&
      new ScatterplotLayer({
        id:   'collision-glow',
        data: agents.filter(a => a.collision_risk).map(a => {
          const firstPath = a.predictions?.[0];
          const firstPt   = Array.isArray(firstPath) ? firstPath[0] : (firstPath?.points?.[0]);
          return firstPt ? { lon: firstPt.y, lat: firstPt.x } : null;
        }).filter(Boolean),
        getPosition:  d => [d.lon, d.lat],
        getFillColor:   [255, 60, 80, 40],
        getLineColor:   [255, 60, 80, 200],
        getRadius:      20,
        radiusUnits:    'pixels',
        stroked:        true,
        lineWidthMinPixels: 2,
        updateTriggers: { getPosition: agents },
      }),

    // ── Signal heatmap ────────────────────────────────────────────────────
    layersToggled.signalHeatmapLayer && new ScatterplotLayer({
      id:   'signal-grid',
      data: MOCK_SIGNAL_GRID,
      getPosition:  d => [d.lon, d.lat],
      getFillColor: d => d.rssi < -95 ? [255, 77, 106, 80] : [0, 230, 118, 20],
      getRadius:    15,
      radiusUnits:  'meters',
    }),

  ].filter(Boolean);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <DeckGL
        layers={layers}
        initialViewState={viewState}
        onViewStateChange={({ viewState }) => setViewState(viewState)}
        controller={true}
      >
        <Map mapStyle={MAP_STYLE} reuseMaps />
      </DeckGL>

      <LayerToggles layers={layersToggled} setLayers={setLayersToggled} />

      {/* Status indicator */}
      <div style={{
        position: 'absolute', top: '12px', left: '12px',
        background: 'rgba(10,10,20,0.7)', backdropFilter: 'blur(8px)',
        border: `1px solid ${isLive ? 'rgba(16,185,129,0.35)' : 'rgba(139,92,246,0.25)'}`,
        borderRadius: '6px', padding: '5px 10px',
        fontSize: '12px', fontFamily: 'var(--font-mono)', fontWeight: 700,
        color: isLive ? '#10B981' : '#A78BFA',
        zIndex: 10,
      }}>
        {isLive ? `● LIVE · ${agents.length} agents` : '○ MOCK DATA'}
      </div>

      {/* Demo Scenario Buttons */}
      <div style={{
        position: 'absolute', bottom: '24px', left: '50%',
        transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 10,
      }}>
        {['Trigger Wrong-Way', 'Simulate Collision Risk', 'Drop 4G Signal', 'Reset'].map((lbl, i) => (
          <button key={i} style={{
            background: 'rgba(10,10,20,0.8)', backdropFilter: 'blur(8px)',
            color: 'var(--text1)', border: '1px solid var(--border)',
            padding: '9px 16px', fontSize: '13px', borderRadius: '6px',
            cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--font-ui)',
          }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(139,92,246,0.2)'; e.currentTarget.style.borderColor = 'rgba(221,214,254,0.3)'; e.currentTarget.style.color = 'var(--text0)'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(10,10,20,0.8)'; e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text1)'; }}
          >
            {lbl}
          </button>
        ))}
      </div>
    </div>
  );
}
