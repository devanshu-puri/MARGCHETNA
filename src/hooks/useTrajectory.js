import { useState, useEffect, useRef } from 'react';
import { MOCK_TRAJECTORY } from '../mock';
import { mqttSubscribe, mqttConnect } from '../services/mqtt';
import { getAgents } from '../services/api';
import { adaptTrajectories } from '../services/adapters';

const POLL_INTERVAL = 1000; // ms

// Connection status enum
export const STATUS = {
  LIVE:  'LIVE',
  MOCK:  'MOCK',
  ERROR: 'ERROR',
};

export function useTrajectory() {
  // agents[] — raw from API (shape: { id, history, predictions, collision_risk })
  const [agents, setAgents]   = useState([]);
  const [metrics, setMetrics] = useState({ ade: 1.31, fde: 2.40 });
  const [status, setStatus]   = useState(STATUS.MOCK);

  // Legacy shape for components still referencing trajectoryData.predictions
  const [trajectoryData, setTrajectoryData] = useState({
    ...MOCK_TRAJECTORY,
    source: 'mock',
  });

  const abortRef    = useRef(null);
  const timerRef    = useRef(null);
  const mountedRef  = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    async function poll() {
      // Cancel any in-flight request
      if (abortRef.current) abortRef.current.abort();
      abortRef.current = new AbortController();

      try {
        const data = await getAgents(abortRef.current.signal);

        if (!mountedRef.current) return;

        // Update agents + metrics directly from API shape
        setAgents(data.agents || []);
        setMetrics({ ade: data.ade ?? 1.31, fde: data.fde ?? 2.40 });
        setStatus(STATUS.LIVE);

        // Also maintain legacy trajectoryData shape via adapter
        try {
          const normalized = adaptTrajectories(data);
          setTrajectoryData({ ...normalized, source: 'api' });
        } catch { /* adapter errors don't crash the live feed */ }

      } catch (err) {
        if (!mountedRef.current) return;
        if (err.name === 'AbortError') return; // cancelled — not an error

        // API unreachable: show mock data, set status to ERROR if no data yet
        setStatus(prev => prev === STATUS.LIVE ? STATUS.ERROR : STATUS.MOCK);
        console.info('[useTrajectory] API unavailable, using mock data');
      }

      // Schedule next poll only after current completes (avoids stacking)
      if (mountedRef.current) {
        timerRef.current = setTimeout(poll, POLL_INTERVAL);
      }
    }

    poll();

    // ── MQTT override (takes priority over polling) ──────────────────────
    let unsubscribe = null;
    mqttConnect(() => {
      unsubscribe = mqttSubscribe('nexus/trajectory', (data) => {
        if (!mountedRef.current) return;
        try {
          setAgents(data.agents || []);
          setMetrics({ ade: data.ade ?? metrics.ade, fde: data.fde ?? metrics.fde });
          setStatus(STATUS.LIVE);
          const normalized = adaptTrajectories(data);
          setTrajectoryData({ ...normalized, source: 'mqtt' });
        } catch {
          setTrajectoryData({ ...data, source: 'mqtt' });
        }
      });
    });

    return () => {
      mountedRef.current = false;
      if (abortRef.current) abortRef.current.abort();
      clearTimeout(timerRef.current);
      if (unsubscribe) unsubscribe();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Derived helpers
  const atRisk   = agents.filter(a => a.collision_risk);
  const isLive   = status === STATUS.LIVE;

  return {
    // New API shape (preferred)
    agents,
    metrics,
    status,
    atRisk,
    isLive,
    // Legacy shape (backwards compat for MapEngine etc.)
    trajectoryData,
  };
}

// TODO: replace polling with WebSocket upgrade:
// const ws = new WebSocket('ws://localhost:8000/ws/trajectory');
// ws.onmessage = (e) => { const data = JSON.parse(e.data); setAgents(data.agents); }
