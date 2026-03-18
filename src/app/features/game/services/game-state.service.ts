import { Injectable, computed, signal } from '@angular/core';

import { GameLevel } from '../../../shared/models/level.model';

export type AnswerValue = string | number;
export type FeedbackState = 'idle' | 'correct' | 'incorrect';

@Injectable({ providedIn: 'root' })
export class GameStateService {
  readonly currentLevel = signal<GameLevel | null>(null);
  readonly selectedAnswer = signal<AnswerValue | null>(null);
  readonly feedbackState = signal<FeedbackState>('idle');
  readonly hasWrongAttempt = signal(false);
  readonly hintVisible = signal(false);
  readonly starsPreview = signal(0);
  readonly isCompleted = computed(() => this.feedbackState() === 'correct');

  readonly feedbackMessage = computed(() => {
    if (this.feedbackState() === 'correct') {
      return 'Boa! Voce acertou essa fase.';
    }

    if (this.feedbackState() === 'incorrect') {
      return 'Quase la! Tente mais uma vez.';
    }

    return 'Escolha a resposta que combina com o desafio.';
  });

  loadLevel(level: GameLevel): void {
    this.currentLevel.set(level);
    this.selectedAnswer.set(null);
    this.feedbackState.set('idle');
    this.hasWrongAttempt.set(false);
    this.hintVisible.set(false);
    this.starsPreview.set(0);
  }

  checkAnswer(answer: AnswerValue): boolean {
    const level = this.currentLevel();

    if (!level || this.feedbackState() === 'correct') {
      return false;
    }

    this.selectedAnswer.set(answer);

    const isCorrect = this.matchesCorrectAnswer(level, answer);

    if (isCorrect) {
      this.feedbackState.set('correct');
      this.hintVisible.set(false);
      this.starsPreview.set(this.hasWrongAttempt() ? Math.max(1, level.starsReward - 1) : level.starsReward);
      return true;
    }

    this.feedbackState.set('incorrect');
    this.hasWrongAttempt.set(true);
    this.hintVisible.set(true);
    return false;
  }

  private matchesCorrectAnswer(level: GameLevel, answer: AnswerValue): boolean {
    switch (level.type) {
      case 'pattern':
      case 'association':
      case 'odd-one-out':
        return level.correctOptionId === answer;
      case 'sequence':
        return level.correctOption === answer;
      default:
        return false;
    }
  }
}
