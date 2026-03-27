import React, { useState } from 'react';
import MapEngine from '../components/map/MapEngine';
import VehicleStatusCard from '../components/dashboard/VehicleStatusCard';
import TrajectoryPanel from '../components/dashboard/TrajectoryPanel';
import AlertsPanel from '../components/dashboard/AlertsPanel';
import CANIPanel from '../components/dashboard/CANIPanel';

export default function DashboardPage() {
  const [layersToggled, setLayersToggled] = useState({
    vehicleLayer: true,
    pedestrianLayer: true,
    trajectoryLayer: true,
    signalHeatmapLayer: true,
  });

  return (
    <div style={{ padding: '32px 48px', minHeight: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column', marginTop: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: '32px', margin: 0, color: 'var(--text0)' }}>LIVE INTELLIGENCE.</h2>
          <div className="font-mono" style={{ color: 'var(--text1)', fontSize: '12px', marginTop: '8px', letterSpacing: '0.05em' }}>
            BENGALURU ORR SECTOR 4 · 47 ACTIVE VEHICLES
          </div>
        </div>
      </div>

      {/* Structured Bento Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'minmax(300px, 1fr) minmax(500px, 2fr) minmax(320px, 1fr)', 
        gridTemplateRows: '1fr',
        gap: '24px',
        flex: 1
      }}>
        
        {/* Left Column: Diagnostics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <VehicleStatusCard />
          <CANIPanel />
        </div>

        {/* Center Column: Massive Map View */}
        <div style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', border: '1px solid var(--border)', minHeight: '650px', background: 'var(--bg1)' }}>
          <MapEngine layersToggled={layersToggled} setLayersToggled={setLayersToggled} />
        </div>

        {/* Right Column: Alerts & AI */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <TrajectoryPanel />
          <AlertsPanel />
        </div>

      </div>
    </div>
  );
}
