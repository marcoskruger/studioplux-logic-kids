import { Injectable } from '@angular/core';

import { GameLevel, LevelAgeGroup, LevelTheme } from '../../../shared/models/level.model';
import { LEVELS_DATA } from '../data/levels.data';

@Injectable({ providedIn: 'root' })
export class LevelsService {
  private readonly levels = [...LEVELS_DATA];

  getAllLevels(): GameLevel[] {
    return this.levels;
  }

  getLevelsByAgeGroup(ageGroup: LevelAgeGroup): GameLevel[] {
    return this.levels.filter((level) => level.ageGroup === ageGroup);
  }

  getLevelsByFilters(
    ageGroup: LevelAgeGroup,
    theme: LevelTheme | 'all',
    timesTableNumber?: number,
  ): GameLevel[] {
    return this.levels.filter((level) => {
      const ageMatches = level.ageGroup === ageGroup;
      const themeMatches = theme === 'all' || level.theme === theme;
      const timesTableMatches =
        theme !== 'times-table' || !timesTableNumber || level.timesTableNumber === timesTableNumber;

      return ageMatches && themeMatches && timesTableMatches;
    });
  }

  countLevelsByAgeGroup(ageGroup: LevelAgeGroup): number {
    return this.getLevelsByAgeGroup(ageGroup).length;
  }

  getLevelById(levelId: number): GameLevel | undefined {
    return this.levels.find((level) => level.id === levelId);
  }

  getNextLevelId(levelId: number, ageGroup?: LevelAgeGroup): number | null {
    return this.getNextLevelIdByContext(levelId, ageGroup);
  }

  getNextLevelIdByContext(
    levelId: number,
    ageGroup?: LevelAgeGroup,
    theme?: LevelTheme,
    timesTableNumber?: number,
  ): number | null {
    const candidateLevels = this.levels.filter((level) => {
      const ageMatches = !ageGroup || level.ageGroup === ageGroup;
      const themeMatches = !theme || level.theme === theme;
      const timesTableMatches =
        theme !== 'times-table' || !timesTableNumber || level.timesTableNumber === timesTableNumber;

      return ageMatches && themeMatches && timesTableMatches;
    });
    const currentIndex = candidateLevels.findIndex((level) => level.id === levelId);

    if (currentIndex === -1 || currentIndex === candidateLevels.length - 1) {
      return null;
    }

    return candidateLevels[currentIndex + 1].id;
  }

  getInitialUnlockedLevelIds(): number[] {
    const starters = new Map<string, number>();

    for (const level of this.levels) {
      const categoryKey =
        level.theme === 'times-table' && level.timesTableNumber
          ? `${level.ageGroup}:${level.theme}:${level.timesTableNumber}`
          : `${level.ageGroup}:${level.theme}`;

      if (!starters.has(categoryKey)) {
        starters.set(categoryKey, level.id);
      }
    }

    return [...starters.values()].sort((left, right) => left - right);
  }
}
