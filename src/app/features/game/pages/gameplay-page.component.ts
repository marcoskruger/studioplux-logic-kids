import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { GameLevel } from '../../../shared/models/level.model';
import { LevelResult } from '../../../shared/models/progress.model';
import { PuzzleRendererComponent } from '../components/puzzle-renderer.component';
import { GameStateService } from '../services/game-state.service';
import { LevelsService } from '../services/levels.service';
import { ProgressService } from '../services/progress.service';

@Component({
  selector: 'app-gameplay-page',
  standalone: true,
  imports: [RouterLink, PuzzleRendererComponent],
  templateUrl: './gameplay-page.component.html',
  styleUrl: './gameplay-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GameplayPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly levelsService = inject(LevelsService);
  protected readonly progressService = inject(ProgressService);
  protected readonly gameState = inject(GameStateService);
  private hasStoredCompletion = false;

  protected readonly totalLevels = this.levelsService.getAllLevels().length;
  protected readonly currentLevel = this.gameState.currentLevel;
  protected readonly completionResult = signal<LevelResult | null>(null);
  protected readonly progressPercent = computed(() => {
    const levelId = this.currentLevel()?.id ?? 1;
    return Math.round((levelId / this.totalLevels) * 100);
  });
  protected readonly nextLevelId = computed(() => {
    const level = this.currentLevel();
    return level
      ? this.levelsService.getNextLevelIdByContext(
          level.id,
          level.ageGroup,
          level.theme,
          level.timesTableNumber,
        )
      : null;
  });

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const levelId = Number(params.get('levelId') ?? 0);
      const level = this.levelsService.getLevelById(levelId);

      if (!level) {
        void this.router.navigateByUrl('/levels');
        return;
      }

      if (!this.progressService.isLevelUnlocked(level.id)) {
        void this.router.navigateByUrl('/levels');
        return;
      }

      this.openLevel(level);
    });
  }

  onAnswer(answer: string | number): void {
    const level = this.currentLevel();

    if (!level) {
      return;
    }

    const isCorrect = this.gameState.checkAnswer(answer);

    if (!isCorrect || this.hasStoredCompletion) {
      return;
    }

    this.completionResult.set(this.progressService.completeLevel(level, this.gameState.starsPreview()));
    this.hasStoredCompletion = true;
  }

  onNext(): void {
    const nextLevelId = this.nextLevelId();

    if (!nextLevelId) {
      void this.router.navigateByUrl('/levels');
      return;
    }

    void this.router.navigate(['/play', nextLevelId]);
  }

  private openLevel(level: GameLevel): void {
    this.hasStoredCompletion = false;
    this.completionResult.set(null);
    this.progressService.markLastPlayed(level.id);
    this.gameState.loadLevel(level);
  }
}
