export type SushiId = 'salmon_nigiri' | 'tamago' | 'tuna_maki';

export type PlateQuality = 'Perfect' | 'Good' | 'Fair' | 'Bad';

export interface SushiDish {
  id: SushiId;
  name: string;
  basePrice: number;
  minigame: 'slice' | 'press' | 'roll';
  accentColor: string;
  tagline: string;
}

export type CatGrade = 'C' | 'A' | 'S';

export type CatPattern =
  | 'calico'
  | 'tuxedo'
  | 'ginger'
  | 'siamese'
  | 'gray_tabby'
  | 'white_vip'
  | 'cream_spot'
  | 'tortie'
  | 'black'
  | 'russian_blue'
  | 'peach_bicolor'
  | 'gold_imperial';

export type CatAccessory =
  | 'tie'
  | 'beret'
  | 'monocle'
  | 'visor'
  | 'cape'
  | 'headset'
  | 'medal'
  | 'crown'
  | 'hardhat'
  | 'scarf'
  | 'glasses'
  | 'none';

export type CatBuffType =
  | 'salmon_bonus'
  | 'tamago_bonus'
  | 'tuna_bonus'
  | 'all_chip_bonus'
  | 'patience_slow'
  | 'quota_boost'
  | 'factory_speed'
  | 'artisan_bonus'
  | 'sanctuary_decay_slow';

export interface CatDef {
  id: string;
  name: string;
  title: string;
  grade: CatGrade;
  rarityLabel: 'Citizen' | 'Officer' | 'Politburo';
  dupChips: number;
  pattern: CatPattern;
  bodyColor: string;
  accentColor: string;
  favoriteDish: SushiId;
  trait: string;
  buffType: CatBuffType;
  buffValue: number;
  accessory: CatAccessory;
  quote: string;
}

export interface CatNeeds {
  fed: number;    // 0..100
  amused: number; // 0..100
  cozy: number;   // 0..100
}

export interface BeltPlate {
  uid: string;
  dishId: SushiId;
  quality: PlateQuality;
  x: number; // 0 to 100 (% across belt)
  automated?: boolean;
}

export interface SeatedCat {
  seatIndex: number;
  catId: string;
  craving: SushiId;
  patience: number; // 0 to 100
  mood: 'waiting' | 'happy' | 'frustrated' | 'angry';
  moodTimer: number;
}

export type DecorCategory = 'paint' | 'print' | 'architecture' | 'furniture';

export interface DecorItem {
  id: string;
  name: string;
  category: DecorCategory;
  cost: number;
  description: string;
  previewColor: string;
  styleKey: string;
  icon?: string;
}

export interface CorporateMemo {
  id: string;
  title: string;
  subtitle: string;
  goal: number;
  progress: number;
  rewardVouchers: number;
  rewardChips: number;
  claimed: boolean;
}

export type MachineType =
  | 'dispenser_salmon'
  | 'dispenser_egg'
  | 'dispenser_tuna'
  | 'belt'
  | 'bot_slicer'
  | 'bot_press'
  | 'bot_roller'
  | 'chute'
  | 'sanctuary_petter'
  | 'sanctuary_laser';

export type Direction = 0 | 1 | 2 | 3; // 0: Right, 1: Down, 2: Left, 3: Up

export type FactoryItemKind =
  | 'raw_salmon'
  | 'raw_egg'
  | 'raw_tuna'
  | 'salmon_nigiri'
  | 'tamago'
  | 'tuna_maki';

export interface FactoryTile {
  x: number;
  y: number;
  machine: MachineType | null;
  dir: Direction;
  holding: FactoryItemKind | null;
  progress: number;
  nappingCatId: string | null;
}

export interface MachineDef {
  type: MachineType;
  name: string;
  shortName: string;
  category: 'dispenser' | 'belt' | 'prep' | 'sanctuary';
  cost: number;
  color: string;
  icon: string;
  description: string;
  removable?: boolean;
}
