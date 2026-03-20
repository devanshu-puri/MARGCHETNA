// Generate a dense grid around Bengaluru center (12.9716, 77.5946)
export const MOCK_SIGNAL_GRID = Array.from({ length: 1500 }, (_, _i) => {
  const latOffset = (Math.random() - 0.5) * 0.1;
  const lonOffset = (Math.random() - 0.5) * 0.1;
  const baseLat = 12.9716;
  const baseLon = 77.5946;
  
  // Create some artificial dead zones
  const isDeadZone1 = Math.abs(latOffset - 0.02) < 0.01 && Math.abs(lonOffset - 0.03) < 0.01;
  const isDeadZone2 = Math.abs(latOffset + 0.03) < 0.01 && Math.abs(lonOffset + 0.02) < 0.01;
  
  let rssi;
  let tech;
  
  if (isDeadZone1 || isDeadZone2) {
    rssi = -110 - Math.random() * 10;
    tech = Math.random() > 0.5 ? '2G' : '3G';
  } else {
    rssi = -70 - Math.random() * 25;
    tech = '4G';
  }

  return {
    lat: baseLat + latOffset,
    lon: baseLon + lonOffset,
    rssi,
    technology: tech
  };
});
