export type GameState = 
  | 'SETUP'
  | 'PASS_PHONE'
  | 'REVEAL'
  | 'DISCUSSION'
  | 'RESULT';

export interface Player {
  id: number;
  name: string;
  role: 'Innocent' | 'Imposter';
  word: string;
}

export interface Category {
  name: string;
  words: string[];
}
