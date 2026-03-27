/**
 * adapters.js
 * 
 * Normalizes the FastAPI response format into the internal mock format.
 * This means zero other code needs to change when connecting a real backend.
 *
 * FastAPI response (GET /agents):
 *   { agents: [{ id, history, predictions: [[{x,y},...]], collision_risk }], ade?, fde? }
 *
 * Internal format (used by TrajectoryPanel + map):
 *   { predictions: [{ id, agentType, history, paths: [{points, probability, risk}] }], ade, fde, timestamp }
 */

/**
 * Convert a FastAPI /agents response → internal trajectory format.
 * @param {Object} apiResponse  - raw response from getTrajectories()
 * @returns {Object}            - matches MOCK_TRAJECTORY shape
 */
export function adaptTrajectories(apiResponse) {
  const { agents = [], ade = 1.31, fde = 2.40 } = apiResponse;

  const predictions = agents.map((agent) => {
    // Each entry in agent.predictions is one hypothesis path: [{x,y}, ...]
    const paths = (agent.predictions || []).map((pathPoints, idx) => {
      // Spread probability evenly across hypotheses; first path gets highest weight
      const totalPaths = agent.predictions.length || 1;
      const probability = idx === 0 ? 0.7 : (0.3 / (totalPaths - 1 || 1));
      return {
        points: pathPoints.map(p => ({ x: p.x, y: p.y })),
        probability,
        risk: agent.collision_risk ? 'high' : 'low',
      };
    });

    return {
      id: agent.id,
      agentType: agent.agent_type || 'pedestrian',
      history: agent.history || [],
      paths,
      collision_risk: agent.collision_risk || false,
    };
  });

  return {
    predictions,
    ade,
    fde,
    timestamp: Date.now(),
    source: 'api', // lets UI show "LIVE" badge
  };
}

/**
 * Convert a FastAPI /alerts response → internal alerts array.
 * @param {Object} apiResponse  - raw response from getAlerts()
 * @returns {Array}             - matches MOCK_ALERTS shape
 */
export function adaptAlerts(apiResponse) {
  const alerts = Array.isArray(apiResponse)
    ? apiResponse
    : (apiResponse.alerts || []);

  return alerts.map((a, i) => ({
    id: a.id || `alert_api_${i}`,
    type: a.type || 'COLLISION_RISK',
    severity: a.severity || 'high',
    agentId: a.agent_id || a.agentId,
    vehicleId: a.vehicle_id || a.vehicleId,
    lat: a.lat,
    lon: a.lon,
    ttc: a.ttc,
    confidence: a.confidence || 1.0,
    message: a.message || 'Alert from AI model',
    timestamp: a.timestamp || Date.now(),
  }));
}

/**
 * Convert a FastAPI /vehicles response → internal vehicles array.
 */
export function adaptVehicles(apiResponse) {
  const vehicles = Array.isArray(apiResponse)
    ? apiResponse
    : (apiResponse.vehicles || []);
  return vehicles;
}
