export const MOCK_ROUTES = [
  {
    id: 'route_b', label: 'Route B — Sarjapur Road', recommended: true,
    eta: 28, etaUnit: 'min',
    score: 81, signalScore: 91, riskScore: 22,
    deadZones: 0, pedestrianConflicts: 3,
    polyline: [[12.9352,77.6245],[12.9400,77.6300],[12.9698,77.7499]],
    rationale: 'Recommended: Route B via Sarjapur Road. Although 4 minutes longer, it avoids 2 connectivity dead zones and 4 fewer predicted pedestrian conflict zones near Silk Board flyover.',
  },
  {
    id: 'route_a', label: 'Route A — Outer Ring Road', recommended: false,
    eta: 24, etaUnit: 'min',
    score: 61, signalScore: 58, riskScore: 67,
    deadZones: 2, pedestrianConflicts: 7,
    polyline: [[12.9352,77.6245],[12.9500,77.6600],[12.9698,77.7499]],
    rationale: null,
  },
  {
    id: 'route_c', label: 'Route C — KR Puram', recommended: false,
    eta: 31, etaUnit: 'min',
    score: 54, signalScore: 49, riskScore: 79,
    deadZones: 3, pedestrianConflicts: 9,
    polyline: [[12.9352,77.6245],[12.9200,77.6500],[12.9698,77.7499]],
    rationale: null,
  },
];
