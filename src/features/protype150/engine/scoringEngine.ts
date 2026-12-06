// Stage targets preserved taaki koi bhi dependent import break na ho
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

export function calculateGrossWpm(
  totalChars: number,
  durationSeconds: number
): number {
  if (durationSeconds <= 0) return 0;
  const elapsedMinutes = durationSeconds / 60;
  return Math.max(0, Math.round((totalChars / 5) / elapsedMinutes));
}

export function calculateNetWpm(
  correctCharsOrTotal: number,
  errors: number,
  durationSeconds: number
): number {
  if (durationSeconds <= 0) return 0;
  const elapsedMinutes = durationSeconds / 60;
  const gross = (correctCharsOrTotal / 5) / elapsedMinutes;
  const errorPenalty = errors / elapsedMinutes;
  return Math.max(0, Math.round(gross - errorPenalty));
}

export function calculateAccuracy(
  correctOrTyped: number,
  errorsOrTotal: number
): number {
  if (errorsOrTotal === 0 && correctOrTyped === 0) return 100;
  // Agar (totalChars, errors) pass hua ho
  if (correctOrTyped >= errorsOrTotal && errorsOrTotal >= 0) {
    const total = correctOrTyped;
    const errors = errorsOrTotal;
    const correct = Math.max(0, total - errors);
    return Math.max(0, Math.min(100, Math.round((correct / total) * 100)));
  }
  // Agar (correctKeys, totalKeys) pass hua ho
  const total = errorsOrTotal;
  const correct = correctOrTyped;
  if (total <= 0) return 100;
  return Math.max(0, Math.min(100, Math.round((correct / total) * 100)));
}

/**
 * 4-Star Mastery System
 * 4 Stars: Speed >= Target + 10% & Accuracy >= 98% (Mastery)
 * 3 Stars: Speed >= Target & Accuracy >= MinAccuracy (Target Met)
 * 2 Stars: Speed >= Target OR Accuracy >= MinAccuracy
 * 1 Star: Lesson completed
 */
export function calculateStars(
  netWpm: number,
  accuracy: number,
  targetOrStageId: number = 25,
  minAccuracy: number = 95
): number {
  if (netWpm === 0 && accuracy === 0) return 0;

  // Agar stageId (1 to 10) pass hua ho toh STAGE_TARGETS se WPM uthayega, warna direct target WPM
  const targetWpm = targetOrStageId <= 10 && STAGE_TARGETS[targetOrStageId] 
    ? STAGE_TARGETS[targetOrStageId] 
    : targetOrStageId;

  // 4 Stars = Elite Mastery
  if (netWpm >= Math.round(targetWpm * 1.1) && accuracy >= 98) {
    return 4;
  }
  // 3 Stars = Met both Target Speed and Target Accuracy
  if (netWpm >= targetWpm && accuracy >= minAccuracy) {
    return 3;
  }
  // 2 Stars = Met Target Speed
  if (netWpm >= targetWpm) {
    return 2;
  }
  // 1 Star = Completed
  return 1;
}
