import axios from 'axios';

// TODO: replace with your deployed Google Cloud Run URL
const BASE_URL = import.meta.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' },
});

// ── TRAJECTORY PREDICTION ─────────────────────────────
// TODO: replace MOCK_TRAJECTORY with this call
export async function predictTrajectory(agents) {
  try {
    const response = await api.post('/predict', { agents });
    return response.data;
  } catch (err) {
    console.error('[api] predictTrajectory failed:', err.message);
    throw err;
  }
}

// ── RISK ASSESSMENT ───────────────────────────────────
// TODO: replace MOCK_ALERTS with this call
export async function getRisk(egoState, nearbyAgents) {
  try {
    const response = await api.post('/risk', { egoState, nearbyAgents });
    return response.data;
  } catch (err) {
    console.error('[api] getRisk failed:', err.message);
    throw err;
  }
}

// ── ROUTE SCORING ─────────────────────────────────────
// TODO: replace MOCK_ROUTES with this call
export async function scoreRoutes(origin, destination) {
  try {
    const response = await api.post('/route', { origin, destination });
    return response.data;
  } catch (err) {
    console.error('[api] scoreRoutes failed:', err.message);
    throw err;
  }
}

// ── SIGNAL HEATMAP ────────────────────────────────────
// TODO: replace MOCK_SIGNAL_GRID with this call
export async function getSignalHeatmap(bbox) {
  try {
    const response = await api.get('/signal-heatmap', { params: bbox });
    return response.data;
  } catch (err) {
    console.error('[api] getSignalHeatmap failed:', err.message);
    throw err;
  }
}

// ── EVENTS FEED ───────────────────────────────────────
export async function getEvents(limit = 20) {
  try {
    const response = await api.get('/events', { params: { limit } });
    return response.data;
  } catch (err) {
    console.error('[api] getEvents failed:', err.message);
    throw err;
  }
}

// ── ROUTE EXPLANATION (Claude Haiku LLM) ─────────────
export async function explainRoute(routeData) {
  try {
    const response = await api.post('/api/route-explain', routeData);
    return response.data;
  } catch (err) {
    console.error('[api] explainRoute failed:', err.message);
    throw err;
  }
}

// ── AGENT DENSITY ─────────────────────────────────────
export async function getAgentDensity(corridor) {
  try {
    const response = await api.post('/agent-density', corridor);
    return response.data;
  } catch (err) {
    console.error('[api] getAgentDensity failed:', err.message);
    throw err;
  }
}

export default api;
