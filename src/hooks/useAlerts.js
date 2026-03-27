import { useState, useEffect } from 'react';
import { MOCK_ALERTS } from '../mock';
import { mqttSubscribe, mqttConnect } from '../services/mqtt';
import { usePolling } from './usePolling';
import { getAlerts } from '../services/api';
import { adaptAlerts } from '../services/adapters';

const fetchAlerts = () => getAlerts();

export function useAlerts() {
  const [alerts, setAlerts] = useState(MOCK_ALERTS);

  // ── REST Polling (3s) ─────────────────────────────────
  const { data: apiData, error: apiError } = usePolling(fetchAlerts, 3000, null);

  useEffect(() => {
    if (apiData) {
      try {
        const incoming = adaptAlerts(apiData);
        setAlerts((prev) => {
          // Merge: prepend new alerts, deduplicate by id, cap at 50
          const existingIds = new Set(prev.map(a => a.id));
          const fresh = incoming.filter(a => !existingIds.has(a.id));
          return [...fresh, ...prev].slice(0, 50);
        });
      } catch (e) {
        console.warn('[useAlerts] adapter error:', e.message);
      }
    }
    if (apiError) {
      console.info('[useAlerts] API unavailable, using mock/MQTT data');
    }
  }, [apiData, apiError]);

  // ── MQTT (real-time prepend) ──────────────────────────
  useEffect(() => {
    let unsubscribe = null;
    mqttConnect(() => {
      unsubscribe = mqttSubscribe('nexus/alerts/#', (data) => {
        setAlerts((prev) => {
          if (prev.find(a => a.id === data.id)) return prev;
          return [data, ...prev].slice(0, 50);
        });
      });
    });
    return () => { if (unsubscribe) unsubscribe(); };
  }, []);

  return { alerts, setAlerts };
}
