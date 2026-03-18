import { Injectable, computed, signal } from '@angular/core';

import { LocalStorageService } from '../../../core/services/local-storage.service';
import { GameLevel, LevelAgeGroup, LevelTheme } from '../../../shared/models/level.model';
import { GameProgressSnapshot, LevelResult } from '../../../shared/models/progress.model';
import { LevelsService } from './levels.service';

const STORAGE_KEY = 'studioplux-logic-kids-progress';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  readonly progress = signal<GameProgressSnapshot>({
    unlockedLevelIds: [],
    completedLevelIds: [],
    starsByLevel: {},
    scoreByLevel: {},
    lastPlayedLevelId: null,
    preferredAgeGroup: '4-5',
    preferredTheme: 'classic',
    preferredTimesTable: 2,
  });
  readonly totalStars = computed(() =>
    Object.values(this.progress().starsByLevel).reduce((sum, value) => sum + value, 0),
  );
  readonly totalScore = computed(() =>
    Object.values(this.progress().scoreByLevel).reduce((sum, value) => sum + value, 0),
  );
  readonly completedLevelsCount = computed(() => this.progress().completedLevelIds.length);
  readonly preferredAgeGroup = computed(() => this.progress().preferredAgeGroup);
  readonly preferredTheme = computed(() => this.progress().preferredTheme);
  readonly preferredTimesTable = computed(() => this.progress().preferredTimesTable);

  constructor(
    private readonly storage: LocalStorageService,
    private readonly levelsService: LevelsService,
  ) {
    const storedProgress = this.storage.getItem<Partial<GameProgressSnapshot>>(
      STORAGE_KEY,
      this.createDefaultProgress(),
    );
    this.progress.set(this.migrateProgress(storedProgress));
  }

  isLevelUnlocked(levelId: number): boolean {
    return this.progress().unlockedLevelIds.includes(levelId);
  }

  isLevelCompleted(levelId: number): boolean {
    return this.progress().completedLevelIds.includes(levelId);
  }

  starsForLevel(levelId: number): number {
    return this.progress().starsByLevel[levelId] ?? 0;
  }

  nextRecommendedLevelId(
    ageGroup?: LevelAgeGroup,
    theme?: LevelTheme,
    timesTableNumber?: number,
  ): number {
    const snapshot = this.progress();
    const preferredAgeGroup = ageGroup ?? snapshot.preferredAgeGroup;
    const preferredTheme = theme ?? snapshot.preferredTheme;
    const preferredTimesTable = timesTableNumber ?? snapshot.preferredTimesTable;
    const preferredLevels = this.levelsService
      .getLevelsByFilters(preferredAgeGroup, preferredTheme, preferredTimesTable)
      .map((level) => level.id);
    const unlockedPreferred = preferredLevels.filter((levelId) => snapshot.unlockedLevelIds.includes(levelId));

    if (
      snapshot.lastPlayedLevelId &&
      this.isLevelUnlocked(snapshot.lastPlayedLevelId) &&
      preferredLevels.includes(snapshot.lastPlayedLevelId)
    ) {
      const lastPlayedCompleted = snapshot.completedLevelIds.includes(snapshot.lastPlayedLevelId);

      if (!lastPlayedCompleted) {
        return snapshot.lastPlayedLevelId;
      }
    }

    const nextPreferred = unlockedPreferred.find(
      (levelId) => !snapshot.completedLevelIds.includes(levelId),
    );

    if (nextPreferred) {
      return nextPreferred;
    }

    const unlockedSorted = [...snapshot.unlockedLevelIds].sort((left, right) => left - right);
    const nextIncomplete = unlockedSorted.find((levelId) => !snapshot.completedLevelIds.includes(levelId));

    return nextIncomplete ?? unlockedSorted.at(-1) ?? 1;
  }

  setPreferredAgeGroup(ageGroup: LevelAgeGroup): void {
    this.updateProgress({
      ...this.progress(),
      preferredAgeGroup: ageGroup,
    });
  }

  setPreferredTheme(theme: LevelTheme): void {
    this.updateProgress({
      ...this.progress(),
      preferredTheme: theme,
    });
  }

  setPreferredTimesTable(timesTableNumber: number): void {
    this.updateProgress({
      ...this.progress(),
      preferredTimesTable: timesTableNumber,
    });
  }

  markLastPlayed(levelId: number): void {
    const level = this.levelsService.getLevelById(levelId);

    this.updateProgress({
      ...this.progress(),
      lastPlayedLevelId: levelId,
      preferredAgeGroup: level?.ageGroup ?? this.progress().preferredAgeGroup,
      preferredTheme: level?.theme ?? this.progress().preferredTheme,
      preferredTimesTable: level?.timesTableNumber ?? this.progress().preferredTimesTable,
    });
  }

  completeLevel(level: GameLevel, starsEarned: number): LevelResult {
    const snapshot = this.progress();
    const nextLevelId = this.levelsService.getNextLevelIdByContext(
      level.id,
      level.ageGroup,
      level.theme,
      level.timesTableNumber,
    );
    const unlockedLevels = new Set(snapshot.unlockedLevelIds);
    const completedLevels = new Set(snapshot.completedLevelIds);
    const starsByLevel = { ...snapshot.starsByLevel };
    const scoreByLevel = { ...snapshot.scoreByLevel };

    completedLevels.add(level.id);
    if (nextLevelId) {
      unlockedLevels.add(nextLevelId);
    }

    const previousStars = starsByLevel[level.id] ?? 0;
    const bestStars = Math.max(previousStars, starsEarned);
    const nextScore = level.rewardScore * bestStars;
    const improvedBestScore = nextScore > (scoreByLevel[level.id] ?? 0);

    starsByLevel[level.id] = bestStars;
    scoreByLevel[level.id] = Math.max(scoreByLevel[level.id] ?? 0, nextScore);

    this.updateProgress({
      unlockedLevelIds: [...unlockedLevels].sort((left, right) => left - right),
      completedLevelIds: [...completedLevels].sort((left, right) => left - right),
      starsByLevel,
      scoreByLevel,
      lastPlayedLevelId: nextLevelId ?? level.id,
      preferredAgeGroup: snapshot.preferredAgeGroup,
      preferredTheme: snapshot.preferredTheme,
      preferredTimesTable: snapshot.preferredTimesTable,
    });

    return {
      isCorrect: true,
      starsEarned,
      scoreEarned: nextScore,
      unlockedNextLevelId: nextLevelId,
      improvedBestScore,
    };
  }

  private updateProgress(progress: GameProgressSnapshot): void {
    this.progress.set(progress);
    this.storage.setItem(STORAGE_KEY, progress);
  }

  private migrateProgress(progress: Partial<GameProgressSnapshot>): GameProgressSnapshot {
    const defaults = this.createDefaultProgress();

    return {
      unlockedLevelIds: [
        ...new Set([...(progress.unlockedLevelIds ?? []), ...defaults.unlockedLevelIds]),
      ].sort((left, right) => left - right),
      completedLevelIds: [...new Set(progress.completedLevelIds ?? [])].sort((left, right) => left - right),
      starsByLevel: progress.starsByLevel ?? {},
      scoreByLevel: progress.scoreByLevel ?? {},
      lastPlayedLevelId: progress.lastPlayedLevelId ?? defaults.lastPlayedLevelId,
      preferredAgeGroup: progress.preferredAgeGroup ?? defaults.preferredAgeGroup,
      preferredTheme: progress.preferredTheme ?? defaults.preferredTheme,
      preferredTimesTable: progress.preferredTimesTable ?? defaults.preferredTimesTable,
    };
  }

  private createDefaultProgress(): GameProgressSnapshot {
    const initialUnlockedLevelIds = this.levelsService.getInitialUnlockedLevelIds();

    return {
      unlockedLevelIds: initialUnlockedLevelIds,
      completedLevelIds: [],
      starsByLevel: {},
      scoreByLevel: {},
      lastPlayedLevelId: initialUnlockedLevelIds[0] ?? 1,
      preferredAgeGroup: '4-5',
      preferredTheme: 'classic',
      preferredTimesTable: 2,
    };
  }
}
