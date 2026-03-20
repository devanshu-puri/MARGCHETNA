export const MOCK_TRAJECTORY = {
  predictions: [
    {
      id: 'ped_0',
      agentType: 'pedestrian',
      history: [{ x: 12.9716, y: 77.5946, vx: 0.8, vy: 0.3 }], // 24 frames ideally
      paths: [
        { points: [{ x: 12.9718, y: 77.5948 }, { x: 12.9720, y: 77.5950 }, { x: 12.9722, y: 77.5952 }], probability: 0.71, risk: 'high' },
        { points: [{ x: 12.9714, y: 77.5950 }, { x: 12.9712, y: 77.5952 }, { x: 12.9710, y: 77.5954 }], probability: 0.19, risk: 'medium' },
        { points: [{ x: 12.9720, y: 77.5944 }, { x: 12.9722, y: 77.5942 }, { x: 12.9724, y: 77.5940 }], probability: 0.10, risk: 'low' },
      ],
    },
    {
      id: 'ped_1',
      agentType: 'pedestrian',
      history: [{ x: 12.9714, y: 77.5950, vx: -0.4, vy: 0.6 }],
      paths: [
        { points: [{ x: 12.9710, y: 77.5955 }, { x: 12.9705, y: 77.5960 }], probability: 0.65, risk: 'low' },
        { points: [{ x: 12.9712, y: 77.5956 }, { x: 12.9710, y: 77.5962 }], probability: 0.35, risk: 'medium' },
      ],
    },
  ],
  ade: 1.31,
  fde: 2.40,
  timestamp: Date.now(),
};
