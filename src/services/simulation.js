// SUMO traffic simulation data service
// Polls SUMO traci Python bridge for vehicle positions and agent data

import { MOCK_VEHICLES, MOCK_PEDESTRIANS, MOCK_CYCLISTS } from '../mock';

const BASE_URL = import.meta.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';
const POLL_INTERVAL_MS = 500; // 2 Hz update rate

let vehiclePoller = null;
let agentPoller = null;

// ── VEHICLE POSITIONS ─────────────────────────────────
export function startVehiclePolling(onData, _onError) {
  if (vehiclePoller) return;

  // TODO: uncomment when SUMO bridge is live
  // vehiclePoller = setInterval(async () => {
  //   try {
  //     const res = await fetch(`${BASE_URL}/simulation/vehicles`);
  //     const data = await res.json();
  //     onData(data.vehicles);
  //   } catch (err) {
  //     onError?.(err);
  //   }
  // }, POLL_INTERVAL_MS);

  // MOCK: animate vehicles with slight position jitter
  vehiclePoller = setInterval(() => {
    const jittered = MOCK_VEHICLES.map(v => ({
      ...v,
      lat: v.lat + (Math.random() - 0.5) * 0.0004,
      lon: v.lon + (Math.random() - 0.5) * 0.0004,
      speed: Math.max(0, v.speed + (Math.random() - 0.5) * 3),
    }));
    onData(jittered);
  }, POLL_INTERVAL_MS);
}

export function stopVehiclePolling() {
  if (vehiclePoller) { clearInterval(vehiclePoller); vehiclePoller = null; }
}

// ── PEDESTRIAN + CYCLIST AGENTS ───────────────────────
export function startAgentPolling(onData, _onError) {
  if (agentPoller) return;

  // TODO: uncomment when nuScenes replay bridge is live
  // agentPoller = setInterval(async () => {
  //   try {
  //     const res = await fetch(`${BASE_URL}/simulation/agents`);
  //     const data = await res.json();
  //     onData(data);
  //   } catch (err) {
  //     onError?.(err);
  //   }
  // }, POLL_INTERVAL_MS);

  // MOCK: animate agents with slight movement
  agentPoller = setInterval(() => {
    const peds = MOCK_PEDESTRIANS.map(p => ({
      ...p,
      lat: p.lat + p.vy * 0.000001,
      lon: p.lon + p.vx * 0.000001,
    }));
    const cyclists = MOCK_CYCLISTS.map(c => ({
      ...c,
      lat: c.lat + c.vy * 0.000003,
      lon: c.lon + c.vx * 0.000003,
    }));
    onData({ pedestrians: peds, cyclists });
  }, POLL_INTERVAL_MS);
}

export function stopAgentPolling() {
  if (agentPoller) { clearInterval(agentPoller); agentPoller = null; }
}

// ── TRIGGER DEMO SCENARIOS ────────────────────────────
export async function triggerDemoScenario(scenarioId) {
  // scenarioId: 1=wrong-way, 2=collision, 3=cani, 4=route, 5=ade-fde
  // TODO: await fetch(`${BASE_URL}/simulation/scenario/${scenarioId}`, { method: 'POST' });
  console.log(`[simulation] triggering demo scenario ${scenarioId} (mock)`);
  return { success: true, scenario: scenarioId };
}
