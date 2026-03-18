import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { SequenceLevel } from '../../../shared/models/level.model';

@Component({
  selector: 'app-sequence-puzzle',
  standalone: true,
  templateUrl: './sequence-puzzle.component.html',
  styleUrl: './sequence-puzzle.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SequencePuzzleComponent {
  readonly level = input.required<SequenceLevel>();
  readonly selectedAnswer = input<string | number | null>(null);
  readonly disabled = input(false);
  readonly answerSelected = output<string | number>();

  choose(option: string | number): void {
    if (this.disabled()) {
      return;
    }

    this.answerSelected.emit(option);
  }

  isEquationItem(item: string | number): boolean {
    return typeof item === 'string' && item.includes('x');
  }
}
