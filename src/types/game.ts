import type { Benchmarks, BoardAnalysis } from '@/lib/benchmarks';

export type Pos = { r: number; c: number };

export type SpecialTileType =
  | 'stone' | 'wild' | 'xfactor' | 'multiplier' | 'shuffle'
  | 'freeze' | 'decay' | 'mirror' | 'magnet' | 'bomb' | 'chain' | 'ghost' | 'tax'
  | null;

export type SpecialTile = {
  type: SpecialTileType;
  value?: number;
  expiryTurns?: number;
  frozen?: boolean;
  /** Magnet only: the tiles it pulled a vowel into when it landed. */
  drawn?: Pos[];
};

export type ScoreBreakdown = {
  base: number;
  rarity: { sum: number; ultraCount: number; bonus: number };
  linkBonus: number;
  linkMultiplier: number;
  /** Tiles this word reused from the previous word. Absent on words scored before it was recorded. */
  sharedTiles?: number;
  lengthBonus: number;
  timeBonus: number;
  multipliers: {
    tileMultiplier: number;
    combinedApplied: number;
    capped: boolean;
    cap: number;
  };
  totalBeforeMultipliers: number;
  total: number;
};

export type UsedWord = {
  word: string;
  score: number;
  breakdown?: ScoreBreakdown;
};

export type FinalGrade = 'None' | 'Bronze' | 'Silver' | 'Gold' | 'Platinum';

export type { Benchmarks, BoardAnalysis };
