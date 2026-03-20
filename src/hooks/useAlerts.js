import { useState, useEffect } from 'react';
import { MOCK_ALERTS } from '../mock';
import { mqttSubscribe, mqttConnect } from '../services/mqtt';

export function useAlerts() {
  const [alerts, setAlerts] = useState(MOCK_ALERTS);

  useEffect(() => {
    let unsubscribe = null;
    mqttConnect(() => {
      unsubscribe = mqttSubscribe('nexus/alerts/#', (data) => {
        // Assume data is an alert object
        setAlerts(prev => {
           // Prevent duplicates
           if(prev.find(a => a.id === data.id)) return prev;
           return [data, ...prev].slice(0, 50);
        });
      });
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  return { alerts, setAlerts };
}
