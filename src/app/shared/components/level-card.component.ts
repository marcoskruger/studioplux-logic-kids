import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { GameLevel } from '../models/level.model';

@Component({
  selector: 'app-level-card',
  standalone: true,
  templateUrl: './level-card.component.html',
  styleUrl: './level-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LevelCardComponent {
  readonly level = input.required<GameLevel>();
  readonly unlocked = input.required<boolean>();
  readonly completed = input.required<boolean>();
  readonly stars = input.required<number>();
  readonly selected = output<number>();

  readonly typeLabel = computed(() => {
    switch (this.level().type) {
      case 'pattern':
        return 'Padrao';
      case 'sequence':
        return 'Sequencia';
      case 'association':
        return 'Associacao';
      case 'odd-one-out':
        return 'Diferente';
    }
  });

  readonly difficultyLabel = computed(() => {
    switch (this.level().difficulty) {
      case 'easy':
        return 'Facil';
      case 'intermediate':
        return 'Intermediario';
      case 'hard':
        return 'Desafio';
    }
  });

  readonly themeLabel = computed(() => {
    switch (this.level().theme) {
      case 'classic':
        return 'Logica';
      case 'alphabet':
        return 'Alfabeto';
      case 'times-table':
        return 'Tabuada';
    }
  });

  onSelect(): void {
    if (!this.unlocked()) {
      return;
    }

    this.selected.emit(this.level().id);
  }
}
