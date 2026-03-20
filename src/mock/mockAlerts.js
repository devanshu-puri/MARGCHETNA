export const MOCK_ALERTS = [
  {
    id: 'alert_001', type: 'WRONG_WAY', severity: 'critical',
    vehicleId: 'VH-07', lat: 12.9716, lon: 77.5946,
    speed: 32.5, heading: 235, confidence: 0.94,
    message: 'Vehicle VH-07 detected travelling wrong-way on ORR one-way segment',
    broadcastRadius: 500, timestamp: Date.now() - 12000,
  },
  {
    id: 'alert_002', type: 'COLLISION_RISK', severity: 'high',
    agentId: 'ped_0', agentType: 'pedestrian',
    ttc: 2.1, confidence: 0.87, lat: 12.9720, lon: 77.5950,
    message: 'Pedestrian ped_0 predicted to cross vehicle path in 2.1 seconds',
    timestamp: Date.now() - 3000,
  },
  {
    id: 'alert_003', type: 'EMERGENCY_VEHICLE', severity: 'high',
    vehicleId: 'AMB-102', lat: 12.9691, lon: 77.5975,
    speed: 45.0, heading: 270, confidence: 0.99,
    message: 'Authorized emergency vehicle approaching from the East',
    broadcastRadius: 1000, timestamp: Date.now() - 45000,
  }
];
