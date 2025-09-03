export enum GameState {
  Welcome = 'WELCOME',
  Hunting = 'HUNTING',
  Finished = 'FINISHED',
}

export interface Clue {
  id: number;
  riddle: string;
  landmarkName: string;
  hintImage: string;
  funFact: string;
}
