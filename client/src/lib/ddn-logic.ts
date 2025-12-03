
export type BiologicalState = 'Maestría' | 'Flujo' | 'Conflicto';

export const BIOLOGICAL_MAP: Record<number, BiologicalState> = {
  0: 'Maestría', 1: 'Maestría', 2: 'Maestría', 3: 'Maestría', 4: 'Maestría', 5: 'Maestría',
  6: 'Maestría', 7: 'Maestría', 8: 'Maestría', 9: 'Maestría', 10: 'Flujo', 11: 'Flujo',
  12: 'Flujo', 13: 'Flujo', 14: 'Conflicto', 15: 'Conflicto', 16: 'Conflicto', 17: 'Conflicto',
  18: 'Conflicto', 19: 'Flujo', 20: 'Flujo', 21: 'Flujo', 22: 'Maestría', 23: 'Maestría',
};

export interface Capsule {
  id: string;
  name: string;
  state: BiologicalState;
  timestamp: number;
}

export const getBiologicalState = (hour: number): BiologicalState => {
  return BIOLOGICAL_MAP[hour] || 'Flujo';
};

export const calculateREDScore = (capsules: Capsule[]) => {
  const oneDayAgo = Date.now() - (24 * 60 * 60 * 1000);
  const recentCapsules = capsules.filter(c => c.timestamp > oneDayAgo);

  const masteryCount = recentCapsules.filter(c => c.state === 'Maestría').length;
  const flowCount = recentCapsules.filter(c => c.state === 'Flujo').length;
  const conflictCount = recentCapsules.filter(c => c.state === 'Conflicto').length;

  const score = (masteryCount + flowCount) - conflictCount;
  
  return { score, masteryCount, flowCount, conflictCount };
};
