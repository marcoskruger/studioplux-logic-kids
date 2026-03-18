import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { PatternLevel } from '../../../shared/models/level.model';

@Component({
  selector: 'app-pattern-puzzle',
  standalone: true,
  templateUrl: './pattern-puzzle.component.html',
  styleUrl: './pattern-puzzle.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatternPuzzleComponent {
  readonly level = input.required<PatternLevel>();
  readonly selectedAnswer = input<string | number | null>(null);
  readonly disabled = input(false);
  readonly answerSelected = output<string>();

  choose(optionId: string): void {
    if (this.disabled()) {
      return;
    }

    this.answerSelected.emit(optionId);
  }
}
