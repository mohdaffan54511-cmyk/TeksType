export type StageId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface GuidedDrill {
  id: string;
  title: string;
  text: string;
  instruction?: string;
}

export interface LessonLearnSection {
  concept: string;
  explanation: string;
  tips: string[];
}

export interface LessonDemoSection {
  activeKeys: string[];
  primaryFinger: string;
  anchorKeys: string[];
  postureTip: string;
}

export interface LessonFinalChallenge {
  text: string;
  targetWpm: number;
  minAccuracy: number;
  timeLimitSeconds?: number;
}

export interface Lesson {
  id: number;
  stageId: StageId;
  lessonNumber: number;
  title: string;
  instructions: string;
  targetWpm: number;
  minAccuracy: number;
  text: string;
  allowedKeys: string[];
  isExam?: boolean;
  timeLimitSeconds?: number;
  allowBackspace: boolean;

  // Interactive 5-Section Architecture
  learn?: LessonLearnSection;
  demonstration?: LessonDemoSection;
  guidedDrills?: GuidedDrill[];
  independentDrills?: GuidedDrill[];
  finalChallenge?: LessonFinalChallenge;
}

export interface LessonResult {
  lessonId: number;
  netWpm: number;
  grossWpm: number;
  accuracy: number;
  stars: 0 | 1 | 2 | 3 | 4;
  timeSpentSeconds: number;
  errorsByChar: Record<string, number>;
  completedAt: string;
}
