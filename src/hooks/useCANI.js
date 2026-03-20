import { useState, useEffect } from 'react';
import { mqttSubscribe, mqttConnect } from '../services/mqtt';

export function useCANI() {
  const [caniState, setCaniState] = useState({ 
    manoeuvreClass: 'straight', 
    confidence: 0.98,
    isSafe: true 
  });
  const [deferralLog, setDeferralLog] = useState([]);

  useEffect(() => {
    let unsubscribe = null;
    mqttConnect(() => {
      unsubscribe = mqttSubscribe('nexus/cani', (data) => {
        setCaniState({ 
          manoeuvreClass: data.manoeuvreClass, 
          confidence: data.confidence, 
          isSafe: data.isSafe 
        });
        if (data.deferredLogItem) {
          setDeferralLog(prev => [data.deferredLogItem, ...prev].slice(0, 12));
        }
      });
    });
    return () => {
      if(unsubscribe) unsubscribe();
    };
  }, []);

  const sendTestNotification = (type) => {
    const isSafety = type === 'SAFETY ALERT';
    const urgency = isSafety ? 1.0 : Math.random() * 0.6; // Mock urgency
    
    // Simulate real logic based on manoeuvre state
    const isDelivered = isSafety || (caniState.isSafe && urgency >= 0.7) || caniState.isSafe;
    
    const logItem = {
      id: Date.now().toString() + Math.random(),
      type,
      status: isDelivered ? 'DELIVERED' : 'DEFERRED',
      manoeuvre: caniState.manoeuvreClass,
      urgency: urgency.toFixed(2),
      time: new Date().toLocaleTimeString()
    };
    
    setDeferralLog(prev => [logItem, ...prev].slice(0, 12));
  };

  return { caniState, setCaniState, deferralLog, sendTestNotification };
}
