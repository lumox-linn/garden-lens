export type Prediction = { id: string; confidence: number };

export const CONFIDENCE_THRESHOLD = 0.7;   // at or above: show the result
export const NOT_RECOGNISED_BELOW = 0.3;    // below: "Not recognised"

// MOCK until the ML team's model is ready.
// Change this to test the other screens: 'confident' | 'unsure' | 'none'
const MOCK_SCENARIO: 'confident' | 'unsure' | 'none' = 'confident';

export async function recognize(_uri: string): Promise<Prediction[]> {
  await new Promise(r => setTimeout(r, 1500)); // pretend the model is working
  if (MOCK_SCENARIO === 'confident')
    return [{ id: 'vanda_miss_joaquim', confidence: 0.94 }, { id: 'bamboo_orchid', confidence: 0.04 }, { id: 'philippine_ground_orchid', confidence: 0.02 }];
  if (MOCK_SCENARIO === 'unsure')
    return [{ id: 'vanda_miss_joaquim', confidence: 0.52 }, { id: 'bamboo_orchid', confidence: 0.31 }, { id: 'philippine_ground_orchid', confidence: 0.11 }];
  return [{ id: 'vanda_miss_joaquim', confidence: 0.12 }, { id: 'bamboo_orchid', confidence: 0.09 }, { id: 'philippine_ground_orchid', confidence: 0.05 }];
}

export function confidenceLabel(c: number) {
  if (c >= 0.85) return 'Very likely';
  if (c >= 0.5) return 'Likely';
  return 'Possible';
}