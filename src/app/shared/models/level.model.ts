import { VisualItem } from './visual-item.model';

export type PuzzleType = 'pattern' | 'sequence' | 'association' | 'odd-one-out';
export type LevelDifficulty = 'easy' | 'intermediate' | 'hard';
export type LevelTheme = 'classic' | 'alphabet' | 'times-table';
export type LevelAgeGroup = '4-5' | '6-7' | '8-10';

export interface BaseLevel {
  id: number;
  type: PuzzleType;
  title: string;
  difficulty: LevelDifficulty;
  theme: LevelTheme;
  ageGroup: LevelAgeGroup;
  timesTableNumber?: number;
  prompt: string;
  hint: string;
  starsReward: number;
  rewardScore: number;
}

export interface PatternLevel extends BaseLevel {
  type: 'pattern';
  sequence: VisualItem[];
  options: VisualItem[];
  correctOptionId: string;
}

export interface SequenceLevel extends BaseLevel {
  type: 'sequence';
  sequence: Array<number | string>;
  options: Array<number | string>;
  correctOption: number | string;
}

export interface AssociationLevel extends BaseLevel {
  type: 'association';
  concept: VisualItem;
  options: VisualItem[];
  correctOptionId: string;
}

export interface OddOneOutLevel extends BaseLevel {
  type: 'odd-one-out';
  items: VisualItem[];
  options: VisualItem[];
  correctOptionId: string;
}

export type GameLevel = PatternLevel | SequenceLevel | AssociationLevel | OddOneOutLevel;
