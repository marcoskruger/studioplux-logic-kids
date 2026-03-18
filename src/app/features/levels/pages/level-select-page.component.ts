import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { LevelCardComponent } from '../../../shared/components/level-card.component';
import { LevelAgeGroup, LevelTheme } from '../../../shared/models/level.model';
import { ProgressSummaryComponent } from '../../../shared/components/progress-summary.component';
import { LevelsService } from '../../game/services/levels.service';
import { ProgressService } from '../../game/services/progress.service';

@Component({
  selector: 'app-level-select-page',
  standalone: true,
  imports: [RouterLink, LevelCardComponent, ProgressSummaryComponent],
  templateUrl: './level-select-page.component.html',
  styleUrl: './level-select-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LevelSelectPageComponent {
  private readonly router = inject(Router);
  private readonly levelsService = inject(LevelsService);
  protected readonly progressService = inject(ProgressService);
  protected readonly ageGroups: Array<{ id: LevelAgeGroup; label: string }> = [
    { id: '4-5', label: '4 a 5 anos' },
    { id: '6-7', label: '6 a 7 anos' },
    { id: '8-10', label: '8 a 10 anos' },
  ];
  protected readonly themeCatalog: Array<{
    id: LevelTheme;
    label: string;
    icon: string;
    description: string;
  }> = [
    {
      id: 'classic',
      label: 'Logica',
      icon: '🧩',
      description: 'Padroes, associacoes e desafios de atencao visual.',
    },
    {
      id: 'alphabet',
      label: 'Alfabeto',
      icon: '🔤',
      description: 'Letras, ordem alfabetica e associacoes por som inicial.',
    },
    {
      id: 'times-table',
      label: 'Tabuada',
      icon: '✖️',
      description: 'Sequencias numericas e praticas leves de multiplicacao.',
    },
  ];
  protected readonly allLevelsCount = this.levelsService.getAllLevels().length;
  protected readonly selectedAgeGroup = computed(() => this.progressService.preferredAgeGroup());
  protected readonly selectedTheme = computed(() => this.progressService.preferredTheme());
  protected readonly selectedTimesTable = computed(() => this.progressService.preferredTimesTable());
  protected readonly timesTables = [2, 3, 4, 5, 6, 7, 8, 9];
  protected readonly currentTheme = computed(
    () => this.themeCatalog.find((theme) => theme.id === this.selectedTheme()) ?? this.themeCatalog[0],
  );
  protected readonly currentThemeLevels = computed(() =>
    this.levelsService.getLevelsByFilters(
      this.selectedAgeGroup(),
      this.selectedTheme(),
      this.selectedTimesTable(),
    ),
  );
  protected readonly currentThemeUnlockedCount = computed(
    () => this.currentThemeLevels().filter((level) => this.progressService.isLevelUnlocked(level.id)).length,
  );
  protected readonly currentThemeCompletedCount = computed(
    () => this.currentThemeLevels().filter((level) => this.progressService.isLevelCompleted(level.id)).length,
  );
  protected readonly currentThemeRecommendedLevelId = computed(() => {
    const levels = this.currentThemeLevels();
    const unlockedLevels = levels.filter((level) => this.progressService.isLevelUnlocked(level.id));
    const recommended =
      unlockedLevels.find((level) => !this.progressService.isLevelCompleted(level.id)) ??
      unlockedLevels[0] ??
      levels[0];

    return recommended?.id ?? null;
  });

  selectAgeGroup(ageGroup: LevelAgeGroup): void {
    this.progressService.setPreferredAgeGroup(ageGroup);
  }

  selectTheme(theme: LevelTheme): void {
    this.progressService.setPreferredTheme(theme);
  }

  selectTimesTable(timesTableNumber: number): void {
    this.progressService.setPreferredTimesTable(timesTableNumber);
  }

  onSelectLevel(levelId: number): void {
    void this.router.navigate(['/play', levelId]);
  }
}
