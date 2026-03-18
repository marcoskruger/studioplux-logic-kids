import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import {
  AssociationLevel,
  GameLevel,
  OddOneOutLevel,
  PatternLevel,
  SequenceLevel,
} from '../../../shared/models/level.model';
import { AssociationPuzzleComponent } from './association-puzzle.component';
import { OddOneOutPuzzleComponent } from './odd-one-out-puzzle.component';
import { PatternPuzzleComponent } from './pattern-puzzle.component';
import { SequencePuzzleComponent } from './sequence-puzzle.component';

@Component({
  selector: 'app-puzzle-renderer',
  standalone: true,
  imports: [
    PatternPuzzleComponent,
    SequencePuzzleComponent,
    AssociationPuzzleComponent,
    OddOneOutPuzzleComponent,
  ],
  templateUrl: './puzzle-renderer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PuzzleRendererComponent {
  readonly level = input.required<GameLevel>();
  readonly selectedAnswer = input<string | number | null>(null);
  readonly disabled = input(false);
  readonly answerSelected = output<string | number>();

  asPattern(level: GameLevel): PatternLevel {
    return level as PatternLevel;
  }

  asSequence(level: GameLevel): SequenceLevel {
    return level as SequenceLevel;
  }

  asAssociation(level: GameLevel): AssociationLevel {
    return level as AssociationLevel;
  }

  asOddOneOut(level: GameLevel): OddOneOutLevel {
    return level as OddOneOutLevel;
  }

  onAnswer(answer: string | number): void {
    this.answerSelected.emit(answer);
  }
}
