export type PictureIllustrationId =
  | 'apple'
  | 'banana'
  | 'orange'
  | 'ball'
  | 'car'
  | 'book'
  | 'cat'
  | 'dog'
  | 'fox'
  | 'sun'
  | 'tree'
  | 'star'
  | 'red-circle'
  | 'blue-square'
  | 'yellow-star'
  | 'elephant'
  | 'chick'
  | 'balloon'
  | 'duck'
  | 'fish'
  | 'strawberry'
  | 'acorn'
  | 'goat'
  | 'hat'
  | 'igloo'
  | 'jam'
  | 'kite'
  | 'lion'
  | 'moon'
  | 'nest'
  | 'pig'
  | 'queen'
  | 'rabbit'
  | 'umbrella'
  | 'van'
  | 'whale'
  | 'xylophone'
  | 'yoyo'
  | 'zebra'
  | 'day-mon'
  | 'day-fri'
  | 'day-sun';

export type ModuleId = 'vocabulary' | 'tracing' | 'cases' | 'math';
export type ExerciseType = 'word-match' | 'tracing' | 'case-match' | 'math';
export type SubjectType = 'english' | 'math';
export type DifficultyLevel = 'easy' | 'medium';
export type DifficultyFilter = 'all' | DifficultyLevel;

export interface WordMatchItem {
  id: string;
  word: string;
  phonicsHint: string;
  illustration: PictureIllustrationId;
  colorScheme: 'sage' | 'sky' | 'coral';
}

export interface LetterCaseItem {
  id: string;
  upper: string;
  lower: string;
  phonicsSpeech: string;
  colorScheme: 'sage' | 'sky' | 'coral';
}

export interface TracingGuideStroke {
  type: 'line' | 'path';
  d?: string;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  colorClass: string;
  badgeX: number;
  badgeY: number;
  stepNumber: number;
}

export interface TracingData {
  character: string;
  word: string;
  speechText: string;
  illustration: PictureIllustrationId;
  strokes: TracingGuideStroke[];
}

export interface MathQuestionData {
  kind: 'count' | 'add' | 'subtract';
  prompt: string;
  speechPrompt: string;
  illustration: PictureIllustrationId;
  leftCount: number;
  rightCount?: number;
  answer: number;
  options: number[];
}

export interface Exercise {
  id: string;
  number: number; // 1 to 45
  level: number;
  difficulty: DifficultyLevel;
  moduleId: ModuleId;
  moduleTitle: string;
  shortLabel: string;
  title: string;
  subject: SubjectType;
  type: ExerciseType;
  starsReward: number;
  wordMatchItems?: WordMatchItem[];
  tracingData?: TracingData;
  caseMatchItems?: LetterCaseItem[];
  mathData?: MathQuestionData;
}

export interface CurriculumModule {
  id: ModuleId;
  number: number;
  title: string;
  shortTabLabel: string;
  description: string;
  subject: SubjectType;
  bgClass: string;
  accentClass: string;
}

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'vocabulary',
    number: 1,
    title: 'Vocabulary & Picture Matching',
    shortTabLabel: 'Pictures',
    description: 'Animals, fruits, colors, shapes & days of the week',
    subject: 'english',
    bgClass: 'bg-[#E1F2E7]',
    accentClass: 'text-[#286743]',
  },
  {
    id: 'tracing',
    number: 2,
    title: 'Alphabet Tracing A–Z',
    shortTabLabel: 'A–Z Trace',
    description: 'Trace all 26 letters A through Z with voice guides',
    subject: 'english',
    bgClass: 'bg-[#FFE8E1]',
    accentClass: 'text-[#994530]',
  },
  {
    id: 'cases',
    number: 3,
    title: 'Uppercase to Lowercase A–Z',
    shortTabLabel: 'A to a',
    description: 'Match every uppercase letter A–Z to lowercase a–z',
    subject: 'english',
    bgClass: 'bg-[#F0EBFA]',
    accentClass: 'text-[#00628D]',
  },
  {
    id: 'math',
    number: 4,
    title: 'Counting & Simple Pre-Math',
    shortTabLabel: 'Math',
    description: 'Count to 10, plus addition & subtraction within 10',
    subject: 'math',
    bgClass: 'bg-[#E2F2FD]',
    accentClass: 'text-[#00628D]',
  },
];

const C1 = '#286743';
const C2 = '#00628D';
const C3 = '#994530';

interface TracingSpec {
  char: string;
  word: string;
  illustration: PictureIllustrationId;
  strokes: TracingGuideStroke[];
}

const ALPHABET_TRACING_SPECS: TracingSpec[] = [
  {
    char: 'A',
    word: 'Apple',
    illustration: 'apple',
    strokes: [
      { type: 'line', x1: 110, y1: 28, x2: 52, y2: 172, colorClass: C1, badgeX: 88, badgeY: 28, stepNumber: 1 },
      { type: 'line', x1: 110, y1: 28, x2: 168, y2: 172, colorClass: C2, badgeX: 132, badgeY: 28, stepNumber: 2 },
      { type: 'line', x1: 72, y1: 120, x2: 148, y2: 120, colorClass: C3, badgeX: 54, badgeY: 120, stepNumber: 3 },
    ],
  },
  {
    char: 'B',
    word: 'Ball',
    illustration: 'ball',
    strokes: [
      { type: 'line', x1: 68, y1: 28, x2: 68, y2: 172, colorClass: C1, badgeX: 46, badgeY: 38, stepNumber: 1 },
      { type: 'path', d: 'M 68 28 C 148 28, 148 100, 68 100', colorClass: C2, badgeX: 126, badgeY: 42, stepNumber: 2 },
      { type: 'path', d: 'M 68 100 C 156 100, 156 172, 68 172', colorClass: C3, badgeX: 132, badgeY: 124, stepNumber: 3 },
    ],
  },
  {
    char: 'C',
    word: 'Cat',
    illustration: 'cat',
    strokes: [
      { type: 'path', d: 'M 156 54 C 128 22, 64 26, 60 100 C 56 174, 128 178, 156 146', colorClass: C1, badgeX: 156, badgeY: 36, stepNumber: 1 },
    ],
  },
  {
    char: 'D',
    word: 'Dog',
    illustration: 'dog',
    strokes: [
      { type: 'line', x1: 68, y1: 28, x2: 68, y2: 172, colorClass: C1, badgeX: 46, badgeY: 38, stepNumber: 1 },
      { type: 'path', d: 'M 68 28 C 168 28, 168 172, 68 172', colorClass: C2, badgeX: 138, badgeY: 46, stepNumber: 2 },
    ],
  },
  {
    char: 'E',
    word: 'Elephant',
    illustration: 'elephant',
    strokes: [
      { type: 'line', x1: 70, y1: 28, x2: 70, y2: 172, colorClass: C1, badgeX: 48, badgeY: 38, stepNumber: 1 },
      { type: 'line', x1: 70, y1: 28, x2: 152, y2: 28, colorClass: C2, badgeX: 142, badgeY: 44, stepNumber: 2 },
      { type: 'line', x1: 70, y1: 100, x2: 136, y2: 100, colorClass: C3, badgeX: 140, badgeY: 100, stepNumber: 3 },
      { type: 'line', x1: 70, y1: 172, x2: 154, y2: 172, colorClass: C1, badgeX: 146, badgeY: 156, stepNumber: 4 },
    ],
  },
  {
    char: 'F',
    word: 'Fox',
    illustration: 'fox',
    strokes: [
      { type: 'line', x1: 74, y1: 28, x2: 74, y2: 172, colorClass: C1, badgeX: 52, badgeY: 38, stepNumber: 1 },
      { type: 'line', x1: 74, y1: 28, x2: 152, y2: 28, colorClass: C2, badgeX: 144, badgeY: 44, stepNumber: 2 },
      { type: 'line', x1: 74, y1: 100, x2: 136, y2: 100, colorClass: C3, badgeX: 140, badgeY: 100, stepNumber: 3 },
    ],
  },
  {
    char: 'G',
    word: 'Goat',
    illustration: 'goat',
    strokes: [
      { type: 'path', d: 'M 154 54 C 126 22, 62 28, 60 100 C 58 172, 134 180, 158 130 L 158 106', colorClass: C1, badgeX: 154, badgeY: 36, stepNumber: 1 },
      { type: 'line', x1: 118, y1: 106, x2: 162, y2: 106, colorClass: C2, badgeX: 114, badgeY: 92, stepNumber: 2 },
    ],
  },
  {
    char: 'H',
    word: 'Hat',
    illustration: 'hat',
    strokes: [
      { type: 'line', x1: 68, y1: 28, x2: 68, y2: 172, colorClass: C1, badgeX: 48, badgeY: 36, stepNumber: 1 },
      { type: 'line', x1: 152, y1: 28, x2: 152, y2: 172, colorClass: C2, badgeX: 172, badgeY: 36, stepNumber: 2 },
      { type: 'line', x1: 68, y1: 100, x2: 152, y2: 100, colorClass: C3, badgeX: 110, badgeY: 84, stepNumber: 3 },
    ],
  },
  {
    char: 'I',
    word: 'Igloo',
    illustration: 'igloo',
    strokes: [
      { type: 'line', x1: 110, y1: 28, x2: 110, y2: 172, colorClass: C1, badgeX: 90, badgeY: 100, stepNumber: 1 },
      { type: 'line', x1: 70, y1: 28, x2: 150, y2: 28, colorClass: C2, badgeX: 54, badgeY: 28, stepNumber: 2 },
      { type: 'line', x1: 70, y1: 172, x2: 150, y2: 172, colorClass: C3, badgeX: 54, badgeY: 172, stepNumber: 3 },
    ],
  },
  {
    char: 'J',
    word: 'Jam',
    illustration: 'jam',
    strokes: [
      { type: 'path', d: 'M 134 28 L 134 134 C 134 176, 68 178, 66 136', colorClass: C1, badgeX: 154, badgeY: 42, stepNumber: 1 },
      { type: 'line', x1: 86, y1: 28, x2: 162, y2: 28, colorClass: C2, badgeX: 70, badgeY: 28, stepNumber: 2 },
    ],
  },
  {
    char: 'K',
    word: 'Kite',
    illustration: 'kite',
    strokes: [
      { type: 'line', x1: 68, y1: 28, x2: 68, y2: 172, colorClass: C1, badgeX: 48, badgeY: 38, stepNumber: 1 },
      { type: 'line', x1: 154, y1: 28, x2: 68, y2: 106, colorClass: C2, badgeX: 160, badgeY: 42, stepNumber: 2 },
      { type: 'line', x1: 92, y1: 86, x2: 158, y2: 172, colorClass: C3, badgeX: 156, badgeY: 150, stepNumber: 3 },
    ],
  },
  {
    char: 'L',
    word: 'Lion',
    illustration: 'lion',
    strokes: [
      { type: 'line', x1: 72, y1: 28, x2: 72, y2: 172, colorClass: C1, badgeX: 50, badgeY: 38, stepNumber: 1 },
      { type: 'line', x1: 72, y1: 172, x2: 156, y2: 172, colorClass: C2, badgeX: 146, badgeY: 154, stepNumber: 2 },
    ],
  },
  {
    char: 'M',
    word: 'Moon',
    illustration: 'moon',
    strokes: [
      { type: 'line', x1: 52, y1: 172, x2: 52, y2: 28, colorClass: C1, badgeX: 38, badgeY: 154, stepNumber: 1 },
      { type: 'line', x1: 52, y1: 28, x2: 110, y2: 120, colorClass: C2, badgeX: 76, badgeY: 38, stepNumber: 2 },
      { type: 'line', x1: 110, y1: 120, x2: 168, y2: 28, colorClass: C3, badgeX: 144, badgeY: 38, stepNumber: 3 },
      { type: 'line', x1: 168, y1: 28, x2: 168, y2: 172, colorClass: C1, badgeX: 184, badgeY: 154, stepNumber: 4 },
    ],
  },
  {
    char: 'N',
    word: 'Nest',
    illustration: 'nest',
    strokes: [
      { type: 'line', x1: 64, y1: 172, x2: 64, y2: 28, colorClass: C1, badgeX: 46, badgeY: 156, stepNumber: 1 },
      { type: 'line', x1: 64, y1: 28, x2: 156, y2: 172, colorClass: C2, badgeX: 98, badgeY: 42, stepNumber: 2 },
      { type: 'line', x1: 156, y1: 172, x2: 156, y2: 28, colorClass: C3, badgeX: 176, badgeY: 42, stepNumber: 3 },
    ],
  },
  {
    char: 'O',
    word: 'Orange',
    illustration: 'orange',
    strokes: [
      { type: 'path', d: 'M 110 28 C 166 28, 166 172, 110 172 C 54 172, 54 28, 110 28 Z', colorClass: C1, badgeX: 110, badgeY: 22, stepNumber: 1 },
    ],
  },
  {
    char: 'P',
    word: 'Pig',
    illustration: 'pig',
    strokes: [
      { type: 'line', x1: 72, y1: 28, x2: 72, y2: 172, colorClass: C1, badgeX: 50, badgeY: 38, stepNumber: 1 },
      { type: 'path', d: 'M 72 28 C 156 28, 156 104, 72 104', colorClass: C2, badgeX: 132, badgeY: 44, stepNumber: 2 },
    ],
  },
  {
    char: 'Q',
    word: 'Queen',
    illustration: 'queen',
    strokes: [
      { type: 'path', d: 'M 110 28 C 164 28, 164 166, 110 166 C 56 166, 56 28, 110 28 Z', colorClass: C1, badgeX: 110, badgeY: 22, stepNumber: 1 },
      { type: 'line', x1: 122, y1: 132, x2: 166, y2: 174, colorClass: C2, badgeX: 172, badgeY: 162, stepNumber: 2 },
    ],
  },
  {
    char: 'R',
    word: 'Rabbit',
    illustration: 'rabbit',
    strokes: [
      { type: 'line', x1: 68, y1: 28, x2: 68, y2: 172, colorClass: C1, badgeX: 48, badgeY: 38, stepNumber: 1 },
      { type: 'path', d: 'M 68 28 C 150 28, 150 100, 68 100', colorClass: C2, badgeX: 128, badgeY: 44, stepNumber: 2 },
      { type: 'line', x1: 96, y1: 100, x2: 154, y2: 172, colorClass: C3, badgeX: 154, badgeY: 150, stepNumber: 3 },
    ],
  },
  {
    char: 'S',
    word: 'Sun',
    illustration: 'sun',
    strokes: [
      { type: 'path', d: 'M 148 48 C 128 22, 66 26, 68 64 C 70 104, 154 98, 152 140 C 150 176, 86 178, 66 150', colorClass: C1, badgeX: 152, badgeY: 36, stepNumber: 1 },
    ],
  },
  {
    char: 'T',
    word: 'Tree',
    illustration: 'tree',
    strokes: [
      { type: 'line', x1: 52, y1: 32, x2: 168, y2: 32, colorClass: C1, badgeX: 48, badgeY: 48, stepNumber: 1 },
      { type: 'line', x1: 110, y1: 32, x2: 110, y2: 172, colorClass: C2, badgeX: 128, badgeY: 102, stepNumber: 2 },
    ],
  },
  {
    char: 'U',
    word: 'Umbrella',
    illustration: 'umbrella',
    strokes: [
      { type: 'path', d: 'M 64 28 L 64 128 C 64 178, 156 178, 156 128 L 156 28', colorClass: C1, badgeX: 46, badgeY: 38, stepNumber: 1 },
    ],
  },
  {
    char: 'V',
    word: 'Van',
    illustration: 'van',
    strokes: [
      { type: 'line', x1: 54, y1: 28, x2: 110, y2: 172, colorClass: C1, badgeX: 48, badgeY: 42, stepNumber: 1 },
      { type: 'line', x1: 166, y1: 28, x2: 110, y2: 172, colorClass: C2, badgeX: 172, badgeY: 42, stepNumber: 2 },
    ],
  },
  {
    char: 'W',
    word: 'Whale',
    illustration: 'whale',
    strokes: [
      { type: 'line', x1: 42, y1: 28, x2: 72, y2: 172, colorClass: C1, badgeX: 36, badgeY: 42, stepNumber: 1 },
      { type: 'line', x1: 72, y1: 172, x2: 110, y2: 76, colorClass: C2, badgeX: 92, badgeY: 130, stepNumber: 2 },
      { type: 'line', x1: 110, y1: 76, x2: 148, y2: 172, colorClass: C3, badgeX: 128, badgeY: 130, stepNumber: 3 },
      { type: 'line', x1: 148, y1: 172, x2: 178, y2: 28, colorClass: C1, badgeX: 184, badgeY: 42, stepNumber: 4 },
    ],
  },
  {
    char: 'X',
    word: 'Xylophone',
    illustration: 'xylophone',
    strokes: [
      { type: 'line', x1: 58, y1: 28, x2: 162, y2: 172, colorClass: C1, badgeX: 48, badgeY: 42, stepNumber: 1 },
      { type: 'line', x1: 162, y1: 28, x2: 58, y2: 172, colorClass: C2, badgeX: 172, badgeY: 42, stepNumber: 2 },
    ],
  },
  {
    char: 'Y',
    word: 'Yo-Yo',
    illustration: 'yoyo',
    strokes: [
      { type: 'line', x1: 58, y1: 28, x2: 110, y2: 102, colorClass: C1, badgeX: 48, badgeY: 40, stepNumber: 1 },
      { type: 'line', x1: 162, y1: 28, x2: 110, y2: 102, colorClass: C2, badgeX: 172, badgeY: 40, stepNumber: 2 },
      { type: 'line', x1: 110, y1: 102, x2: 110, y2: 172, colorClass: C3, badgeX: 128, badgeY: 148, stepNumber: 3 },
    ],
  },
  {
    char: 'Z',
    word: 'Zebra',
    illustration: 'zebra',
    strokes: [
      { type: 'line', x1: 58, y1: 32, x2: 162, y2: 32, colorClass: C1, badgeX: 48, badgeY: 32, stepNumber: 1 },
      { type: 'line', x1: 162, y1: 32, x2: 58, y2: 168, colorClass: C2, badgeX: 154, badgeY: 54, stepNumber: 2 },
      { type: 'line', x1: 58, y1: 168, x2: 162, y2: 168, colorClass: C3, badgeX: 154, badgeY: 152, stepNumber: 3 },
    ],
  },
];

const TRACING_EXERCISES: Exercise[] = ALPHABET_TRACING_SPECS.map((spec, idx) => ({
  id: `ex-${6 + idx}`,
  number: 6 + idx, // 6 to 31
  level: idx + 1,
  difficulty: idx < 13 ? 'easy' : 'medium',
  moduleId: 'tracing',
  moduleTitle: 'Alphabet Tracing A–Z',
  shortLabel: spec.char,
  title: `Trace Letter ${spec.char}`,
  subject: 'english',
  type: 'tracing',
  starsReward: 10,
  tracingData: {
    character: spec.char,
    word: spec.word,
    speechText: `${spec.char} is for ${spec.word}`,
    illustration: spec.illustration,
    strokes: spec.strokes,
  },
}));

const CASE_GROUPS: {
  label: string;
  title: string;
  difficulty: DifficultyLevel;
  letters: string[];
}[] = [
  { label: 'A–C', title: 'Match A, B, C to a, b, c', difficulty: 'easy', letters: ['A', 'B', 'C'] },
  { label: 'D–F', title: 'Match D, E, F to d, e, f', difficulty: 'easy', letters: ['D', 'E', 'F'] },
  { label: 'G–I', title: 'Match G, H, I to g, h, i', difficulty: 'easy', letters: ['G', 'H', 'I'] },
  { label: 'J–L', title: 'Match J, K, L to j, k, l', difficulty: 'easy', letters: ['J', 'K', 'L'] },
  { label: 'M–O', title: 'Match M, N, O to m, n, o', difficulty: 'medium', letters: ['M', 'N', 'O'] },
  { label: 'P–R', title: 'Match P, Q, R to p, q, r', difficulty: 'medium', letters: ['P', 'Q', 'R'] },
  { label: 'S–U', title: 'Match S, T, U to s, t, u', difficulty: 'medium', letters: ['S', 'T', 'U'] },
  { label: 'V–X', title: 'Match V, W, X to v, w, x', difficulty: 'medium', letters: ['V', 'W', 'X'] },
  { label: 'Y–Z', title: 'Match Y, Z to y, z', difficulty: 'medium', letters: ['Y', 'Z'] },
];

const SCHEMES: ('sage' | 'sky' | 'coral')[] = ['sage', 'sky', 'coral'];

const CASE_EXERCISES: Exercise[] = CASE_GROUPS.map((group, idx) => ({
  id: `ex-${32 + idx}`,
  number: 32 + idx, // 32 to 40
  level: idx + 1,
  difficulty: group.difficulty,
  moduleId: 'cases',
  moduleTitle: 'Uppercase to Lowercase A–Z',
  shortLabel: group.label,
  title: group.title,
  subject: 'english',
  type: 'case-match',
  starsReward: 10,
  caseMatchItems: group.letters.map((upper, lIdx) => {
    const lower = upper.toLowerCase();
    return {
      id: lower,
      upper,
      lower,
      phonicsSpeech: `Big ${upper}, little ${lower}`,
      colorScheme: SCHEMES[lIdx % SCHEMES.length],
    };
  }),
}));

export const EXERCISES: Exercise[] = [
  // =========================================================================
  // MODULE 1: Vocabulary & Picture Matching (Exercises 1–5)
  // =========================================================================
  {
    id: 'ex-1',
    number: 1,
    level: 1,
    difficulty: 'easy',
    moduleId: 'vocabulary',
    moduleTitle: 'Vocabulary & Picture Matching',
    shortLabel: 'Animals',
    title: 'Animals: Cat, Dog & Fox',
    subject: 'english',
    type: 'word-match',
    starsReward: 10,
    wordMatchItems: [
      { id: 'cat', word: 'Cat', phonicsHint: 'Cat! C is for Cat', illustration: 'cat', colorScheme: 'sage' },
      { id: 'dog', word: 'Dog', phonicsHint: 'Dog! D is for Dog', illustration: 'dog', colorScheme: 'sky' },
      { id: 'fox', word: 'Fox', phonicsHint: 'Fox! F is for Fox', illustration: 'fox', colorScheme: 'coral' },
    ],
  },
  {
    id: 'ex-2',
    number: 2,
    level: 2,
    difficulty: 'easy',
    moduleId: 'vocabulary',
    moduleTitle: 'Vocabulary & Picture Matching',
    shortLabel: 'Fruits',
    title: 'Fruits: Apple, Banana & Orange',
    subject: 'english',
    type: 'word-match',
    starsReward: 10,
    wordMatchItems: [
      { id: 'apple', word: 'Apple', phonicsHint: 'Apple! A is for Apple', illustration: 'apple', colorScheme: 'coral' },
      { id: 'banana', word: 'Banana', phonicsHint: 'Banana! B is for Banana', illustration: 'banana', colorScheme: 'sage' },
      { id: 'orange', word: 'Orange', phonicsHint: 'Orange! O is for Orange', illustration: 'orange', colorScheme: 'sky' },
    ],
  },
  {
    id: 'ex-3',
    number: 3,
    level: 3,
    difficulty: 'medium',
    moduleId: 'vocabulary',
    moduleTitle: 'Vocabulary & Picture Matching',
    shortLabel: 'Shapes',
    title: 'Colors & Shapes',
    subject: 'english',
    type: 'word-match',
    starsReward: 10,
    wordMatchItems: [
      { id: 'red-circle', word: 'Red Circle', phonicsHint: 'Red Circle!', illustration: 'red-circle', colorScheme: 'coral' },
      { id: 'blue-square', word: 'Blue Square', phonicsHint: 'Blue Square!', illustration: 'blue-square', colorScheme: 'sky' },
      { id: 'yellow-star', word: 'Yellow Star', phonicsHint: 'Yellow Star!', illustration: 'yellow-star', colorScheme: 'sage' },
    ],
  },
  {
    id: 'ex-4',
    number: 4,
    level: 4,
    difficulty: 'medium',
    moduleId: 'vocabulary',
    moduleTitle: 'Vocabulary & Picture Matching',
    shortLabel: 'Days',
    title: 'Days of the Week',
    subject: 'english',
    type: 'word-match',
    starsReward: 10,
    wordMatchItems: [
      { id: 'monday', word: 'Monday', phonicsHint: 'Monday starts the school week!', illustration: 'day-mon', colorScheme: 'sage' },
      { id: 'friday', word: 'Friday', phonicsHint: 'Friday is fun day!', illustration: 'day-fri', colorScheme: 'sky' },
      { id: 'sunday', word: 'Sunday', phonicsHint: 'Sunday is sunny rest day!', illustration: 'day-sun', colorScheme: 'coral' },
    ],
  },
  {
    id: 'ex-5',
    number: 5,
    level: 5,
    difficulty: 'medium',
    moduleId: 'vocabulary',
    moduleTitle: 'Vocabulary & Picture Matching',
    shortLabel: 'Nature',
    title: 'Nature & Toys: Sun, Tree & Ball',
    subject: 'english',
    type: 'word-match',
    starsReward: 10,
    wordMatchItems: [
      { id: 'sun', word: 'Sun', phonicsHint: 'Sun! S is for Sun', illustration: 'sun', colorScheme: 'coral' },
      { id: 'tree', word: 'Tree', phonicsHint: 'Tree! T is for Tree', illustration: 'tree', colorScheme: 'sage' },
      { id: 'ball', word: 'Ball', phonicsHint: 'Ball! B is for Ball', illustration: 'ball', colorScheme: 'sky' },
    ],
  },

  // =========================================================================
  // MODULE 2: Alphabet Tracing A–Z (Exercises 6–31)
  // =========================================================================
  ...TRACING_EXERCISES,

  // =========================================================================
  // MODULE 3: Uppercase to Lowercase A–Z (Exercises 32–40)
  // =========================================================================
  ...CASE_EXERCISES,

  // =========================================================================
  // MODULE 4: Counting & Simple Pre-Math up to 10 (Exercises 41–45)
  // =========================================================================
  {
    id: 'ex-41',
    number: 41,
    level: 1,
    difficulty: 'easy',
    moduleId: 'math',
    moduleTitle: 'Counting & Simple Pre-Math',
    shortLabel: '5 Chicks',
    title: 'Count 5 Yellow Chicks',
    subject: 'math',
    type: 'math',
    starsReward: 10,
    mathData: {
      kind: 'count',
      prompt: 'Count the yellow chicks!',
      speechPrompt: 'How many yellow chicks do you see? Tap the right number!',
      illustration: 'chick',
      leftCount: 5,
      answer: 5,
      options: [3, 4, 5, 6],
    },
  },
  {
    id: 'ex-42',
    number: 42,
    level: 2,
    difficulty: 'easy',
    moduleId: 'math',
    moduleTitle: 'Counting & Simple Pre-Math',
    shortLabel: '9 Apples',
    title: 'Count 9 Red Apples',
    subject: 'math',
    type: 'math',
    starsReward: 10,
    mathData: {
      kind: 'count',
      prompt: 'Count the red apples!',
      speechPrompt: 'How many red apples do you see? Count up to 10!',
      illustration: 'apple',
      leftCount: 9,
      answer: 9,
      options: [7, 8, 9, 10],
    },
  },
  {
    id: 'ex-43',
    number: 43,
    level: 3,
    difficulty: 'easy',
    moduleId: 'math',
    moduleTitle: 'Counting & Simple Pre-Math',
    shortLabel: '2 + 3',
    title: 'Visual Addition: 2 + 3 Stars',
    subject: 'math',
    type: 'math',
    starsReward: 10,
    mathData: {
      kind: 'add',
      prompt: '2 stars + 3 stars = ?',
      speechPrompt: 'Two stars plus three stars equals how many?',
      illustration: 'star',
      leftCount: 2,
      rightCount: 3,
      answer: 5,
      options: [4, 5, 6, 7],
    },
  },
  {
    id: 'ex-44',
    number: 44,
    level: 4,
    difficulty: 'medium',
    moduleId: 'math',
    moduleTitle: 'Counting & Simple Pre-Math',
    shortLabel: '4 + 4',
    title: 'Visual Addition: 4 + 4 Oranges',
    subject: 'math',
    type: 'math',
    starsReward: 10,
    mathData: {
      kind: 'add',
      prompt: '4 oranges + 4 oranges = ?',
      speechPrompt: 'Four oranges plus four oranges equals how many?',
      illustration: 'orange',
      leftCount: 4,
      rightCount: 4,
      answer: 8,
      options: [6, 7, 8, 9],
    },
  },
  {
    id: 'ex-45',
    number: 45,
    level: 5,
    difficulty: 'medium',
    moduleId: 'math',
    moduleTitle: 'Counting & Simple Pre-Math',
    shortLabel: '7 - 3',
    title: 'Visual Subtraction: 7 - 3 Balloons',
    subject: 'math',
    type: 'math',
    starsReward: 10,
    mathData: {
      kind: 'subtract',
      prompt: '7 balloons - 3 balloons = ?',
      speechPrompt: 'Seven balloons minus three balloons equals how many?',
      illustration: 'balloon',
      leftCount: 7,
      rightCount: 3,
      answer: 4,
      options: [2, 3, 4, 5],
    },
  },
];

export function getExercisesByModule(moduleId: ModuleId): Exercise[] {
  return EXERCISES.filter((ex) => ex.moduleId === moduleId);
}

export function getExerciseById(id: string): Exercise | undefined {
  return EXERCISES.find((ex) => ex.id === id);
}

export function filterExercisesByDifficulty(
  exercises: readonly Exercise[],
  filter: DifficultyFilter
): Exercise[] {
  if (filter === 'all') return [...exercises];
  return exercises.filter((ex) => ex.difficulty === filter);
}
