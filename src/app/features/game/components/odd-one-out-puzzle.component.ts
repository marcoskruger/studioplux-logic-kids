import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { OddOneOutLevel } from '../../../shared/models/level.model';

@Component({
  selector: 'app-odd-one-out-puzzle',
  standalone: true,
  templateUrl: './odd-one-out-puzzle.component.html',
  styleUrl: './odd-one-out-puzzle.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OddOneOutPuzzleComponent {
  readonly level = input.required<OddOneOutLevel>();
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
