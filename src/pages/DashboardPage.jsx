import React, { useState } from 'react';
import MetricBadge from '../components/shared/MetricBadge';
import MapEngine from '../components/map/MapEngine';
import VehicleStatusCard from '../components/dashboard/VehicleStatusCard';
import TrajectoryPanel from '../components/dashboard/TrajectoryPanel';
import RiskEnginePanel from '../components/dashboard/RiskEnginePanel';
import AlertsPanel from '../components/dashboard/AlertsPanel';
import CANIPanel from '../components/dashboard/CANIPanel';
import ConnectivityPanel from '../components/dashboard/ConnectivityPanel';
import MetricsPanel from '../components/dashboard/MetricsPanel';
import RoutePanel from '../components/dashboard/RoutePanel';
import LLMPanel from '../components/dashboard/LLMPanel';

export default function DashboardPage() {
  // Shared state that components might trigger or listen to
  const [layersToggled, setLayersToggled] = useState({
    vehicleLayer: true,
    pedestrianLayer: true,
    cyclistLayer: true,
    trajectoryLayer: true,
    collisionLayer: true,
    wrongWayLayer: true,
    signalHeatmapLayer: false
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 56px)' }}>
      {/* Top Command Bar */}
      <div style={{ height: '44px', background: 'rgba(13,17,23,0.9)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', padding: '0 24px', gap: '32px' }}>
        <MetricBadge value="1.31m" label="ADE" colour="var(--teal)" />
        <MetricBadge value="12" label="V2N Alerts" colour="var(--red)" />
        <MetricBadge value="45" label="Notifs Deferred" colour="var(--orange)" />
        <MetricBadge value="47" label="Live Vehicles" colour="var(--blue)" />
        <MetricBadge value="82%" label="Signal Coverage" colour="var(--purple)" />
        <MetricBadge value="2.40m" label="FDE" colour="var(--gold)" />
      </div>

      {/* Main Two-Column Layout */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        {/* Left: Map Engine (68%) */}
        <div style={{ flex: '0 0 68%', position: 'relative', borderRight: '1px solid var(--border)', background: 'var(--bg0)' }}>
          <MapEngine layersToggled={layersToggled} setLayersToggled={setLayersToggled} />
        </div>

        {/* Right: Control Panels (32%) */}
        <div className="scroll-y" style={{ flex: '0 0 32%', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px', background: 'var(--bg1)' }}>
          <VehicleStatusCard />
          <TrajectoryPanel />
          <RiskEnginePanel />
          <AlertsPanel />
          <CANIPanel />
          <ConnectivityPanel />
          <MetricsPanel />
          <RoutePanel />
          <LLMPanel />
        </div>
      </div>
    </div>
  );
}
