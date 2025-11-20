export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export type ViewState = 'HERO' | 'CUTSCENE' | 'AVATAR' | 'MAP' | 'GAME_CANOPY';

export interface AvatarConfig {
  skinTone: string;
  hairStyle: string;
  clothing: string;
  accessory: string;
}

export type LevelDifficulty = 'BEGINNER' | 'BUILDER' | 'HACKER';

export interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: LevelDifficulty;
  initialCode: string;
}

export interface GameState {
  xp: number;
  badges: string[];
  currentLevel: LevelDifficulty;
}