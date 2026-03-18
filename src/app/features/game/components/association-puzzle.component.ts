import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { AssociationLevel } from '../../../shared/models/level.model';

@Component({
  selector: 'app-association-puzzle',
  standalone: true,
  templateUrl: './association-puzzle.component.html',
  styleUrl: './association-puzzle.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssociationPuzzleComponent {
  readonly level = input.required<AssociationLevel>();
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
