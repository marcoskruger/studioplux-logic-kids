import { LevelAgeGroup, LevelTheme } from './level.model';

export interface GameProgressSnapshot {
  unlockedLevelIds: number[];
  completedLevelIds: number[];
  starsByLevel: Record<number, number>;
  scoreByLevel: Record<number, number>;
  lastPlayedLevelId: number | null;
  preferredAgeGroup: LevelAgeGroup;
  preferredTheme: LevelTheme;
  preferredTimesTable: number;
}

export interface LevelResult {
  isCorrect: boolean;
  starsEarned: number;
  scoreEarned: number;
  unlockedNextLevelId: number | null;
  improvedBestScore: boolean;
}
