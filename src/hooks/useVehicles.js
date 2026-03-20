import { useState, useEffect } from 'react';
import { MOCK_VEHICLES } from '../mock';
import { startVehiclePolling, stopVehiclePolling } from '../services/simulation';

export function useVehicles() {
  const [vehicles, setVehicles] = useState(MOCK_VEHICLES);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    startVehiclePolling(
      (data) => setVehicles(data),
      (err) => {
        console.error(err);
        setIsConnected(false);
      }
    );
    return () => stopVehiclePolling();
  }, []);

  return { vehicles, isConnected };
}
