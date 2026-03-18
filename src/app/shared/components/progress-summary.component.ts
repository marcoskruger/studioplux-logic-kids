import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-progress-summary',
  standalone: true,
  templateUrl: './progress-summary.component.html',
  styleUrl: './progress-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressSummaryComponent {
  readonly levelsCompleted = input.required<number>();
  readonly totalLevels = input.required<number>();
  readonly totalStars = input.required<number>();
  readonly totalScore = input.required<number>();
}
