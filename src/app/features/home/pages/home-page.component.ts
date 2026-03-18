import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProgressSummaryComponent } from '../../../shared/components/progress-summary.component';
import { LevelAgeGroup, LevelTheme } from '../../../shared/models/level.model';
import { LevelsService } from '../../game/services/levels.service';
import { ProgressService } from '../../game/services/progress.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, ProgressSummaryComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  private readonly levelsService = inject(LevelsService);
  protected readonly progressService = inject(ProgressService);
  protected readonly totalLevels = this.levelsService.getAllLevels().length;
  protected readonly ageGroups: Array<{ id: LevelAgeGroup; label: string; subtitle: string }> = [
    { id: '4-5', label: '4 a 5 anos', subtitle: 'descobertas bem visuais' },
    { id: '6-7', label: '6 a 7 anos', subtitle: 'sequencias e associacoes' },
    { id: '8-10', label: '8 a 10 anos', subtitle: 'desafios maiores e tabuada' },
  ];
  protected readonly themes: Array<{ id: LevelTheme; label: string; icon: string }> = [
    { id: 'classic', label: 'Logica', icon: '🧩' },
    { id: 'alphabet', label: 'Alfabeto', icon: '🔤' },
    { id: 'times-table', label: 'Tabuada', icon: '✖️' },
  ];
  protected readonly selectedAgeGroup = this.progressService.preferredAgeGroup;
  protected readonly selectedTheme = this.progressService.preferredTheme;
  protected readonly selectedTimesTable = this.progressService.preferredTimesTable;
  protected readonly timesTables = [2, 3, 4, 5, 6, 7, 8, 9];
  protected readonly nextLevelId = computed(() =>
    this.progressService.nextRecommendedLevelId(
      this.selectedAgeGroup(),
      this.selectedTheme(),
      this.selectedTimesTable(),
    ),
  );
  protected readonly totalLevelsForAge = computed(() =>
    this.levelsService.countLevelsByAgeGroup(this.selectedAgeGroup()),
  );
  protected readonly totalLevelsForTheme = computed(
    () =>
      this.levelsService.getLevelsByFilters(
        this.selectedAgeGroup(),
        this.selectedTheme(),
        this.selectedTimesTable(),
      ).length,
  );

  selectAgeGroup(ageGroup: LevelAgeGroup): void {
    this.progressService.setPreferredAgeGroup(ageGroup);
  }

  selectTheme(theme: LevelTheme): void {
    this.progressService.setPreferredTheme(theme);
  }

  selectTimesTable(timesTableNumber: number): void {
    this.progressService.setPreferredTimesTable(timesTableNumber);
  }
}
