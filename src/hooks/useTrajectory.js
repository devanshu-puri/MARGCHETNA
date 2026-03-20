import { useState, useEffect } from 'react';
import { MOCK_TRAJECTORY } from '../mock';
import { mqttSubscribe, mqttConnect } from '../services/mqtt';

export function useTrajectory() {
  const [trajectoryData, setTrajectoryData] = useState(MOCK_TRAJECTORY);

  useEffect(() => {
    let unsubscribe = null;
    mqttConnect(() => {
      unsubscribe = mqttSubscribe('nexus/trajectory', (data) => {
        setTrajectoryData(data);
      });
    });

    return () => {
      if(unsubscribe) unsubscribe();
    };
  }, []);

  return { trajectoryData };
}
