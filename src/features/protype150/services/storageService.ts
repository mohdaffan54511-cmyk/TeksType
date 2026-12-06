import { LessonResult } from "../types/lessonTypes";

const STORAGE_KEY = "protype150_progress_v1";

export interface UserProgress {
  completedLessons: Record<number, LessonResult>;
  unlockedLessonId: number;
  totalStars: number;
}

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: {},
  unlockedLessonId: 1,
  totalStars: 0
};

export function loadUserProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      completedLessons: parsed.completedLessons || {},
      unlockedLessonId: parsed.unlockedLessonId || 1,
      totalStars: parsed.totalStars || 0
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveLessonResult(result: LessonResult): UserProgress {
  const current = loadUserProgress();
  const existing = current.completedLessons[result.lessonId];

  // Keep highest stars and best net WPM
  const bestStars = existing ? Math.max(existing.stars, result.stars) as (0 | 1 | 2 | 3) : result.stars;
  const bestWpm = existing ? Math.max(existing.netWpm, result.netWpm) : result.netWpm;

  current.completedLessons[result.lessonId] = {
    ...result,
    stars: bestStars,
    netWpm: bestWpm
  };

  // Recalculate total stars
  current.totalStars = Object.values(current.completedLessons).reduce(
    (sum, item) => sum + item.stars,
    0
  );

  // Unlock next lesson if passed with at least 1 star
  if (result.stars > 0 && result.lessonId >= current.unlockedLessonId && result.lessonId < 150) {
    current.unlockedLessonId = result.lessonId + 1;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch (err) {
    console.error("Failed to save progress to localStorage", err);
  }

  return current;
}
