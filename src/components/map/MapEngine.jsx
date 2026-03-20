import React, { useState } from 'react';
import DeckGL from '@deck.gl/react';
import { ScatterplotLayer, PathLayer } from '@deck.gl/layers';
import { Map } from 'react-map-gl/maplibre';
import LayerToggles from './LayerToggles';
import { useVehicles } from '../../hooks/useVehicles';
import { MOCK_TRAJECTORY, MOCK_SIGNAL_GRID, MOCK_PEDESTRIANS } from '../../mock';

const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

const INITIAL_VIEW_STATE = {
  longitude: 77.5946,
  latitude: 12.9716,
  zoom: 16,
  pitch: 45,
  bearing: 0
};

export default function MapEngine({ layersToggled, setLayersToggled }) {
  const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);
  const { vehicles } = useVehicles();
  
  const layers = [
    layersToggled.vehicleLayer && new ScatterplotLayer({
      id: 'vehicles',
      data: vehicles,
      getPosition: d => [d.lon, d.lat],
      getFillColor: d => d.id === 'VH-07' ? [255, 77, 106] : [0, 212, 255], 
      getRadius: d => d.id === 'VH-07' ? 12 : 8,
      radiusUnits: 'pixels',
      stroked: true,
      getLineColor: [255,255,255],
      lineWidthMinPixels: 1,
      updateTriggers: { getPosition: vehicles }
    }),
    
    layersToggled.pedestrianLayer && new ScatterplotLayer({
      id: 'pedestrians',
      data: MOCK_PEDESTRIANS,
      getPosition: d => [d.lon, d.lat],
      getFillColor: [255, 155, 61],
      getRadius: 4,
      radiusUnits: 'pixels'
    }),

    layersToggled.trajectoryLayer && new PathLayer({
      id: 'trajectories',
      data: MOCK_TRAJECTORY.predictions.flatMap(p => p.paths),
      getPath: d => d.points.map(pt => [pt.y, pt.x]), 
      getColor: d => {
        if (d.risk === 'high') return [255, 77, 106, 200];
        if (d.risk === 'medium') return [255, 155, 61, 200];
        return [0, 229, 195, 150];
      },
      getWidth: d => d.risk === 'high' ? 4 : 2,
      widthUnits: 'pixels'
    }),
    
    layersToggled.signalHeatmapLayer && new ScatterplotLayer({
      id: 'signal-grid',
      data: MOCK_SIGNAL_GRID,
      getPosition: d => [d.lon, d.lat],
      getFillColor: d => d.rssi < -95 ? [255, 77, 106, 80] : [0, 230, 118, 20],
      getRadius: 15,
      radiusUnits: 'meters'
    })
  ].filter(Boolean);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* 
        deck.gl renders correctly with an existing base map when used alongside maplibre-gl map. 
        Setting reuseMaps improves performance.
      */}
      <DeckGL
        layers={layers}
        initialViewState={viewState}
        onViewStateChange={({ viewState }) => setViewState(viewState)}
        controller={true}
      >
        <Map mapStyle={MAP_STYLE} reuseMaps />
      </DeckGL>
      
      <LayerToggles layers={layersToggled} setLayers={setLayersToggled} />
      
      {/* Demo Scenario Buttons */}
      <div style={{ position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 10 }}>
        {['Trigger Wrong-Way', 'Simulate Collision Risk', 'Drop 4G Signal', 'Reset'].map((lbl, i) => (
          <button key={i} style={{
            background: 'rgba(13,17,23,0.8)', backdropFilter: 'blur(8px)', color: 'var(--text0)', border: '1px solid var(--border)', 
            padding: '8px 16px', fontSize: '11px', borderRadius: '4px', cursor: 'pointer', transition: '0.2s'
          }}
          onMouseOver={(e) => e.target.style.background = 'var(--bg3)'}
          onMouseOut={(e) => e.target.style.background = 'rgba(13,17,23,0.8)'}
          >
            {lbl}
          </button>
        ))}
      </div>
    </div>
  );
}
