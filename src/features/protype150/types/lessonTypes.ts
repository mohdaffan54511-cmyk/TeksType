export type StageId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface Lesson {
  id: number; // 1 to 150
  stageId: StageId;
  lessonNumber: number; // 1 to 15 within stage
  title: string;
  instructions: string;
  targetWpm: number;
  minAccuracy: number;
  text: string;
  allowedKeys: string[];
  isExam?: boolean;
  timeLimitSeconds?: number;
  allowBackspace: boolean;
}

export interface LessonResult {
  lessonId: number;
  netWpm: number;
  grossWpm: number;
  accuracy: number;
  stars: 0 | 1 | 2 | 3;
  timeSpentSeconds: number;
  errorsByChar: Record<string, number>;
  completedAt: string;
}
