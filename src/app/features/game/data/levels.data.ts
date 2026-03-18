import { GameLevel, LevelAgeGroup, LevelDifficulty } from '../../../shared/models/level.model';

const red = { id: 'red', label: 'Vermelho', emoji: '🔴', color: '#ff7b8f' };
const blue = { id: 'blue', label: 'Azul', emoji: '🔵', color: '#7bd4ff' };
const yellow = { id: 'yellow', label: 'Amarelo', emoji: '🟡', color: '#ffd76a' };
const green = { id: 'green', label: 'Verde', emoji: '🟢', color: '#91df98' };
const purple = { id: 'purple', label: 'Roxo', emoji: '🟣', color: '#af97ff' };
const star = { id: 'star', label: 'Estrela', emoji: '⭐', color: '#ffd15c' };
const heart = { id: 'heart', label: 'Coracao', emoji: '💗', color: '#ff96b4' };
const moon = { id: 'moon', label: 'Lua', emoji: '🌙', color: '#a7a5ff' };
const sun = { id: 'sun', label: 'Sol', emoji: '🌞', color: '#ffb554' };
const strawberry = { id: 'strawberry', label: 'Morango', emoji: '🍓', color: '#ff90a3' };
const banana = { id: 'banana', label: 'Banana', emoji: '🍌', color: '#f1d15b' };
const apple = { id: 'apple', label: 'Maca', emoji: '🍎', color: '#ff7c7c' };
const grape = { id: 'grape', label: 'Uva', emoji: '🍇', color: '#8f7cff' };
const car = { id: 'car', label: 'Carro', emoji: '🚗', color: '#7fd4ff' };
const dog = { id: 'dog', label: 'Cachorro', emoji: '🐶', color: '#ffc48c' };
const bone = { id: 'bone', label: 'Osso', emoji: '🦴', color: '#f7e4bc' };
const cloud = { id: 'cloud', label: 'Nuvem', emoji: '☁️', color: '#b4c9ef' };
const umbrella = { id: 'umbrella', label: 'Guarda-chuva', emoji: '☂️', color: '#9e8dff' };
const bee = { id: 'bee', label: 'Abelha', emoji: '🐝', color: '#ffcf4d' };
const flower = { id: 'flower', label: 'Flor', emoji: '🌸', color: '#ff98c0' };
const toothbrush = { id: 'toothbrush', label: 'Escova', emoji: '🪥', color: '#7fd4ff' };
const teeth = { id: 'teeth', label: 'Dente', emoji: '🦷', color: '#ffffff' };
const fish = { id: 'fish', label: 'Peixe', emoji: '🐟', color: '#80d7ff' };
const cat = { id: 'cat', label: 'Gato', emoji: '🐱', color: '#ffba83' };
const bus = { id: 'bus', label: 'Onibus', emoji: '🚌', color: '#ffd14f' };
const circle = { id: 'circle', label: 'Circulo', emoji: '⚪', color: '#ffffff' };
const triangle = { id: 'triangle', label: 'Triangulo', emoji: '🔺', color: '#ff8b7e' };
const square = { id: 'square', label: 'Quadrado', emoji: '🟦', color: '#7fd4ff' };
const diamond = { id: 'diamond', label: 'Losango', emoji: '🔷', color: '#67c6ff' };

const letterA = { id: 'letter-a', label: 'Letra A', emoji: 'A', color: '#ff9e9e' };
const letterB = { id: 'letter-b', label: 'Letra B', emoji: 'B', color: '#8f7cff' };
const letterC = { id: 'letter-c', label: 'Letra C', emoji: 'C', color: '#7cc9ff' };
const letterF = { id: 'letter-f', label: 'Letra F', emoji: 'F', color: '#ffb482' };
const letterG = { id: 'letter-g', label: 'Letra G', emoji: 'G', color: '#6fc7e8' };
const letterH = { id: 'letter-h', label: 'Letra H', emoji: 'H', color: '#ff92b1' };

const airplane = { id: 'airplane', label: 'Aviao', emoji: '✈️', color: '#8fd5ff' };
const ball = { id: 'ball', label: 'Bola', emoji: '⚽', color: '#ffffff' };
const house = { id: 'house', label: 'Casa', emoji: '🏠', color: '#ffd38c' };
const seal = { id: 'seal', label: 'Foca', emoji: '🦭', color: '#9ec9de' };
const guitar = { id: 'guitar', label: 'Guitarra', emoji: '🎸', color: '#ffad66' };
const helicopter = { id: 'helicopter', label: 'Helicoptero', emoji: '🚁', color: '#87c8ff' };

const BASE_LEVELS: GameLevel[] = [
  {
    id: 1,
    type: 'pattern',
    title: 'Cores pulando',
    difficulty: 'easy',
    theme: 'classic',
    ageGroup: '4-5',
    prompt: 'Qual cor vem agora?',
    hint: 'Olhe para a repeticao das duas primeiras cores.',
    starsReward: 3,
    rewardScore: 30,
    sequence: [red, blue, red, blue],
    options: [green, blue, red],
    correctOptionId: 'red',
  },
  {
    id: 2,
    type: 'association',
    title: 'Amigo do cachorro',
    difficulty: 'easy',
    theme: 'classic',
    ageGroup: '4-5',
    prompt: 'Qual objeto combina com o cachorro?',
    hint: 'Pense no que o cachorro gosta de brincar.',
    starsReward: 3,
    rewardScore: 30,
    concept: dog,
    options: [cloud, bone, car],
    correctOptionId: 'bone',
  },
  {
    id: 3,
    type: 'association',
    title: 'Letra A',
    difficulty: 'easy',
    theme: 'alphabet',
    ageGroup: '4-5',
    prompt: 'Qual figura comeca com A?',
    hint: 'A de aviao.',
    starsReward: 3,
    rewardScore: 35,
    concept: letterA,
    options: [ball, airplane, house],
    correctOptionId: 'airplane',
  },
  {
    id: 4,
    type: 'sequence',
    title: 'Contando com calma',
    difficulty: 'easy',
    theme: 'classic',
    ageGroup: '4-5',
    prompt: 'Qual numero vem depois?',
    hint: 'Os numeros estao crescendo de um em um.',
    starsReward: 3,
    rewardScore: 30,
    sequence: [1, 2, 3],
    options: [4, 5, 6],
    correctOption: 4,
  },
  {
    id: 5,
    type: 'odd-one-out',
    title: 'Quem nao combina?',
    difficulty: 'easy',
    theme: 'classic',
    ageGroup: '4-5',
    prompt: 'Qual item e diferente?',
    hint: 'A maioria e fruta.',
    starsReward: 3,
    rewardScore: 35,
    items: [apple, banana, strawberry, car, apple, banana],
    options: [car, apple, banana],
    correctOptionId: 'car',
  },
  {
    id: 6,
    type: 'pattern',
    title: 'Estrela e coracao',
    difficulty: 'easy',
    theme: 'classic',
    ageGroup: '4-5',
    prompt: 'Escolha o proximo desenho.',
    hint: 'Os simbolos fazem dupla e repetem.',
    starsReward: 3,
    rewardScore: 35,
    sequence: [star, heart, star, heart],
    options: [heart, star, moon],
    correctOptionId: 'star',
  },
  {
    id: 7,
    type: 'sequence',
    title: 'ABC inicial',
    difficulty: 'easy',
    theme: 'alphabet',
    ageGroup: '4-5',
    prompt: 'Qual letra vem depois?',
    hint: 'Pense na musica do alfabeto.',
    starsReward: 3,
    rewardScore: 35,
    sequence: ['A', 'B', 'C'],
    options: ['D', 'E', 'F'],
    correctOption: 'D',
  },
  {
    id: 8,
    type: 'association',
    title: 'Letra B',
    difficulty: 'easy',
    theme: 'alphabet',
    ageGroup: '4-5',
    prompt: 'Qual figura comeca com B?',
    hint: 'B de bola.',
    starsReward: 3,
    rewardScore: 35,
    concept: letterB,
    options: [ball, fish, house],
    correctOptionId: 'ball',
  },
  {
    id: 9,
    type: 'odd-one-out',
    title: 'Forma diferente',
    difficulty: 'easy',
    theme: 'classic',
    ageGroup: '4-5',
    prompt: 'Qual forma nao e igual?',
    hint: 'Quase todas sao circulos.',
    starsReward: 3,
    rewardScore: 40,
    items: [circle, circle, triangle, circle, circle, circle],
    options: [triangle, circle, square],
    correctOptionId: 'triangle',
  },
  {
    id: 11,
    type: 'pattern',
    title: 'Dia e noite',
    difficulty: 'intermediate',
    theme: 'classic',
    ageGroup: '6-7',
    prompt: 'Quem aparece agora?',
    hint: 'Sol e lua ficam se alternando.',
    starsReward: 3,
    rewardScore: 45,
    sequence: [sun, moon, sun, moon, sun],
    options: [sun, moon, star],
    correctOptionId: 'moon',
  },
  {
    id: 12,
    type: 'sequence',
    title: 'Pulando de dois',
    difficulty: 'intermediate',
    theme: 'classic',
    ageGroup: '6-7',
    prompt: 'Qual numero continua?',
    hint: 'Cada numero aumenta sempre 2.',
    starsReward: 3,
    rewardScore: 45,
    sequence: [2, 4, 6, 8],
    options: [9, 10, 12],
    correctOption: 10,
  },
  {
    id: 13,
    type: 'association',
    title: 'Dia de chuva',
    difficulty: 'intermediate',
    theme: 'classic',
    ageGroup: '6-7',
    prompt: 'O que combina com a chuva?',
    hint: 'Pense no que usamos para nos proteger.',
    starsReward: 3,
    rewardScore: 45,
    concept: cloud,
    options: [umbrella, flower, sun],
    correctOptionId: 'umbrella',
  },
  {
    id: 14,
    type: 'association',
    title: 'Letra C',
    difficulty: 'intermediate',
    theme: 'alphabet',
    ageGroup: '6-7',
    prompt: 'Qual figura comeca com C?',
    hint: 'C de casa.',
    starsReward: 3,
    rewardScore: 50,
    concept: letterC,
    options: [guitar, house, seal],
    correctOptionId: 'house',
  },
  {
    id: 16,
    type: 'pattern',
    title: 'Cores em trio',
    difficulty: 'intermediate',
    theme: 'classic',
    ageGroup: '6-7',
    prompt: 'Qual cor fecha o trio?',
    hint: 'Vermelho, azul, amarelo e depois repete.',
    starsReward: 3,
    rewardScore: 50,
    sequence: [red, blue, yellow, red, blue],
    options: [green, yellow, purple],
    correctOptionId: 'yellow',
  },
  {
    id: 17,
    type: 'odd-one-out',
    title: 'Fruta ou bicho?',
    difficulty: 'intermediate',
    theme: 'classic',
    ageGroup: '6-7',
    prompt: 'Qual item e o diferente?',
    hint: 'Quase todos sao frutas.',
    starsReward: 3,
    rewardScore: 50,
    items: [apple, banana, grape, apple, bee, grape],
    options: [bee, grape, banana],
    correctOptionId: 'bee',
  },
  {
    id: 18,
    type: 'sequence',
    title: 'Alfabeto no meio',
    difficulty: 'intermediate',
    theme: 'alphabet',
    ageGroup: '6-7',
    prompt: 'Qual letra vem depois?',
    hint: 'A ordem segue normal.',
    starsReward: 3,
    rewardScore: 50,
    sequence: ['D', 'E', 'F'],
    options: ['G', 'H', 'I'],
    correctOption: 'G',
  },
  {
    id: 19,
    type: 'association',
    title: 'Letra G',
    difficulty: 'intermediate',
    theme: 'alphabet',
    ageGroup: '6-7',
    prompt: 'Qual figura comeca com G?',
    hint: 'G de guitarra.',
    starsReward: 3,
    rewardScore: 55,
    concept: letterG,
    options: [guitar, helicopter, umbrella],
    correctOptionId: 'guitar',
  },
  {
    id: 21,
    type: 'sequence',
    title: 'Dobro magico',
    difficulty: 'hard',
    theme: 'classic',
    ageGroup: '8-10',
    prompt: 'Descubra o proximo numero.',
    hint: 'Cada numero vale o dobro do anterior.',
    starsReward: 3,
    rewardScore: 60,
    sequence: [1, 2, 4, 8],
    options: [10, 16, 12],
    correctOption: 16,
  },
  {
    id: 22,
    type: 'association',
    title: 'Hora de escovar',
    difficulty: 'hard',
    theme: 'classic',
    ageGroup: '8-10',
    prompt: 'Qual item combina com o dente?',
    hint: 'Pense no que usamos para limpar.',
    starsReward: 3,
    rewardScore: 60,
    concept: teeth,
    options: [toothbrush, fish, flower],
    correctOptionId: 'toothbrush',
  },
  {
    id: 24,
    type: 'association',
    title: 'Letra F',
    difficulty: 'hard',
    theme: 'alphabet',
    ageGroup: '8-10',
    prompt: 'Qual figura comeca com F?',
    hint: 'F de foca.',
    starsReward: 3,
    rewardScore: 60,
    concept: letterF,
    options: [seal, fish, bee],
    correctOptionId: 'seal',
  },
  {
    id: 25,
    type: 'odd-one-out',
    title: 'Animal ou veiculo?',
    difficulty: 'hard',
    theme: 'classic',
    ageGroup: '8-10',
    prompt: 'Qual item e diferente do grupo?',
    hint: 'Quase todos sao animais.',
    starsReward: 3,
    rewardScore: 60,
    items: [cat, dog, cat, dog, cat, bus],
    options: [cat, dog, bus],
    correctOptionId: 'bus',
  },
  {
    id: 26,
    type: 'pattern',
    title: 'Letras dancando',
    difficulty: 'hard',
    theme: 'alphabet',
    ageGroup: '8-10',
    prompt: 'Qual letra completa o padrao?',
    hint: 'A, B, C e depois repete.',
    starsReward: 3,
    rewardScore: 65,
    sequence: [letterA, letterB, letterC, letterA, letterB],
    options: [letterC, letterF, letterG],
    correctOptionId: 'letterC',
  },
  {
    id: 28,
    type: 'odd-one-out',
    title: 'Qual letra saiu?',
    difficulty: 'hard',
    theme: 'alphabet',
    ageGroup: '8-10',
    prompt: 'Qual letra e a diferente?',
    hint: 'Quase todas sao a mesma letra.',
    starsReward: 3,
    rewardScore: 65,
    items: [letterH, letterH, letterG, letterH, letterH, letterH],
    options: [letterF, letterG, letterH],
    correctOptionId: 'letterG',
  },
  {
    id: 29,
    type: 'pattern',
    title: 'Formas em fila',
    difficulty: 'hard',
    theme: 'classic',
    ageGroup: '8-10',
    prompt: 'Qual forma vem agora?',
    hint: 'Circulo, quadrado, triangulo e depois repete.',
    starsReward: 3,
    rewardScore: 65,
    sequence: [circle, square, triangle, circle, square],
    options: [diamond, triangle, circle],
    correctOptionId: 'triangle',
  },
];

type TimesTablePreset = {
  ageGroup: LevelAgeGroup;
  difficulty: LevelDifficulty;
  rewardScore: number;
};

const TIMES_TABLE_PRESETS: TimesTablePreset[] = [
  {
    ageGroup: '4-5',
    difficulty: 'easy',
    rewardScore: 40,
  },
  {
    ageGroup: '6-7',
    difficulty: 'intermediate',
    rewardScore: 55,
  },
  {
    ageGroup: '8-10',
    difficulty: 'hard',
    rewardScore: 70,
  },
];

const createMultiplierSets = (): number[][] =>
  Array.from({ length: 10 }, (_, index) => {
    const answerMultiplier = index + 1;
    const firstMultiplier = Math.max(1, answerMultiplier - 2);
    const secondMultiplier = Math.max(1, answerMultiplier - 1);

    return [firstMultiplier, secondMultiplier, answerMultiplier];
  });

const TIMES_TABLE_MULTIPLIER_SETS = createMultiplierSets();

const createTimesTableSequence = (table: number, multipliers: number[]): string[] =>
  multipliers.map((multiplier, index) => {
    const isLast = index === multipliers.length - 1;
    return `${table} x ${multiplier} = ${isLast ? '?' : table * multiplier}`;
  });

const createTimesTableOptions = (table: number, answerMultiplier: number): number[] => {
  const correctAnswer = table * answerMultiplier;
  const distractors = [correctAnswer - table, correctAnswer + table, correctAnswer + table * 2]
    .filter((value) => value > 0 && value !== correctAnswer)
    .slice(0, 2);

  return [...new Set([correctAnswer, ...distractors])].sort((left, right) => left - right);
};

const createTimesTableLevels = (startingId: number): GameLevel[] => {
  let nextId = startingId;

  return Array.from({ length: 8 }, (_, offset) => offset + 2).flatMap((table) =>
    TIMES_TABLE_PRESETS.flatMap((preset) =>
      TIMES_TABLE_MULTIPLIER_SETS.map((multipliers, exerciseIndex) => {
        const answerMultiplier = multipliers[multipliers.length - 1];

        return {
          id: nextId++,
          type: 'sequence' as const,
          title: `Tabuada do ${table} · Exercicio ${exerciseIndex + 1}`,
          difficulty: preset.difficulty,
          theme: 'times-table' as const,
          ageGroup: preset.ageGroup,
          timesTableNumber: table,
          prompt: `Complete a conta da tabuada do ${table}.`,
          hint: `Some ${table} de cada vez para descobrir o resultado.`,
          starsReward: 3,
          rewardScore: preset.rewardScore + exerciseIndex * 5,
          sequence: createTimesTableSequence(table, multipliers),
          options: createTimesTableOptions(table, answerMultiplier),
          correctOption: table * answerMultiplier,
        };
      }),
    ),
  );
};

const TIMES_TABLE_LEVELS = createTimesTableLevels(100);

export const LEVELS_DATA: GameLevel[] = [...BASE_LEVELS, ...TIMES_TABLE_LEVELS];
