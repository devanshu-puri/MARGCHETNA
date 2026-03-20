export const COLORS = {
  bg0: '#06080F',
  bg1: '#0D1117',
  bg2: '#161B22',
  bg3: '#1C2333',
  border: '#21262D',
  border2: '#30363D',
  blue: '#00D4FF',
  blueDim: '#003A52',
  purple: '#7B61FF',
  purpleDim: '#1A1240',
  red: '#FF4D6A',
  redDim: '#2D0A12',
  orange: '#FF9B3D',
  orangeDim: '#2D1500',
  green: '#00E676',
  greenDim: '#002B18',
  gold: '#FFD060',
  goldDim: '#2A1F00',
  teal: '#00E5C3',
  tealDim: '#003530',
  text0: '#E6EDF3',
  text1: '#8B949E',
  text2: '#484F58'
};

export function getRiskColor(riskLevel) {
  switch (riskLevel?.toLowerCase()) {
    case 'high': return COLORS.red;
    case 'medium': return COLORS.orange;
    case 'low': return COLORS.teal;
    default: return COLORS.blue;
  }
}

export function getSignalColor(score) {
  if (score >= 70) return COLORS.green;
  if (score >= 40) return COLORS.orange;
  return COLORS.red;
}
