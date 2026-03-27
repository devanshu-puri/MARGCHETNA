/**
 * services/api.js
 * Clean API layer using native fetch with AbortController.
 * ENV: set VITE_BACKEND_URL in .env to override default.
 */

const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000';

// ── Generic fetch helper with AbortController ─────────────────────────────
async function apiFetch(path, signal) {
  const res = await fetch(`${BASE_URL}${path}`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// ── Trajectory / agents ───────────────────────────────────────────────────
// GET /agents → { agents: [...], ade, fde }
export async function getAgents(signal) {
  return apiFetch('/agents', signal);
}

// Alias kept for adapter layer compatibility
export const getTrajectories = getAgents;

// ── Vehicles ──────────────────────────────────────────────────────────────
export async function getVehicles(signal) {
  return apiFetch('/vehicles', signal);
}

// ── Alerts ────────────────────────────────────────────────────────────────
export async function getAlerts(signal) {
  return apiFetch('/alerts', signal);
}

// ── Inference (Colab ONNX model) ──────────────────────────────────────────
export async function predictTrajectory(agents, signal) {
  const res = await fetch(`${BASE_URL}/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ agents }),
    signal,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// ── Legacy endpoints ──────────────────────────────────────────────────────
export async function scoreRoutes(origin, destination) {
  const res = await fetch(`${BASE_URL}/route`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ origin, destination }),
  });
  return res.json();
}

export async function explainRoute(routeData) {
  const res = await fetch(`${BASE_URL}/api/route-explain`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(routeData),
  });
  return res.json();
}

export async function getSignalHeatmap(bbox) {
  return apiFetch(`/signal-heatmap?${new URLSearchParams(bbox)}`);
}

// TODO: replace polling with WebSocket upgrade:
// const ws = new WebSocket(`${BASE_URL.replace('http','ws')}/ws/trajectory`);
