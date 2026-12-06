export const STAGE_TARGETS: Record<number, number> = {
  1: 10,
  2: 15,
  3: 20,
  4: 25,
  5: 30,
  6: 35,
  7: 40,
  8: 45,
  9: 50,
  10: 60
};

export function calculateNetWpm(
  correctChars: number,
  uncorrectedErrors: number,
  durationSeconds: number
): number {
  if (durationSeconds <= 0) return 0;
  const elapsedMinutes = durationSeconds / 60;
  const netWords = (correctChars / 5) - uncorrectedErrors;
  return Math.max(0, Math.round(netWords / elapsedMinutes));
}

export function calculateGrossWpm(
  totalChars: number,
  durationSeconds: number
): number {
  if (durationSeconds <= 0) return 0;
  const elapsedMinutes = durationSeconds / 60;
  return Math.max(0, Math.round((totalChars / 5) / elapsedMinutes));
}

export function calculateAccuracy(
  correctKeys: number,
  totalKeys: number
): number {
  if (totalKeys === 0) return 100;
  return Math.max(0, Math.min(100, Math.round((correctKeys / totalKeys) * 100)));
}

export function calculateStars(
  netWpm: number,
  accuracy: number,
  stageId: number
): 0 | 1 | 2 | 3 {
  if (accuracy < 90) return 0;
  const targetWpm = STAGE_TARGETS[stageId] || 20;

  if (accuracy >= 98 && netWpm >= Math.round(targetWpm * 1.15)) return 3;
  if (accuracy >= 95 && netWpm >= targetWpm) return 2;
  return 1;
}
