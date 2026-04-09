export type GameScreen = 
  | 'SPLASH' 
  | 'MAIN_MENU' 
  | 'LOADING' 
  | 'IN_GAME' 
  | 'PAUSE' 
  | 'GAME_OVER' 
  | 'SETTINGS'
  | 'INVENTORY'
  | 'CHARACTER'
  | 'MISSION_SELECT';

export type ItemCategory = 'WEAPON' | 'AMMO' | 'MEDICAL' | 'MATERIAL' | 'KEY' | 'APPAREL' | 'ACCESSORY';

export interface InventoryItem {
  id: string;
  name: string;
  category: ItemCategory;
  description: string;
  weight: number;
  icon: string;
  quantity: number;
  maxStack: number;
  rarity: 'COMMON' | 'UNCOMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
  durability?: number; // 0-100
  maxDurability?: number;
  slotType?: EquipmentSlot;
}

export type EquipmentSlot = 
  | 'HEAD' | 'TORSO' | 'HANDS' | 'LEGS' 
  | 'PRIMARY' | 'SECONDARY' | 'MELEE' | 'THROWABLE'
  | 'BACKPACK' | 'FLASHLIGHT' | 'RADIO';

export interface Loadout {
  head: InventoryItem | null;
  torso: InventoryItem | null;
  hands: InventoryItem | null;
  legs: InventoryItem | null;
  primary: InventoryItem | null;
  secondary: InventoryItem | null;
  melee: InventoryItem | null;
  throwable: InventoryItem | null;
  backpack: InventoryItem | null;
  flashlight: InventoryItem | null;
  radio: InventoryItem | null;
}

export interface InventoryState {
  items: (InventoryItem | null)[];
  loadout: Loadout;
  weightLimit: number;
  currentWeight: number;
  quickSlots: (string | null)[];
}

export interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string;
  stats: {
    health: number;
    stamina: number;
    speed: number;
  };
}

export interface Weapon {
  id: string;
  name: string;
  type: 'primary' | 'secondary' | 'melee';
  ammo: number;
  maxAmmo: number;
  reserve: number;
  icon: string;
}

export interface GameStats {
  hp: number;
  stamina: number;
  hunger: number;
  thirst: number;
  noiseLevel: number;
  wave: number;
  zombiesRemaining: number;
  survivalTime: number;
  kills: number;
  accuracy: number;
  xpGained: number;
}

export type SettingsTab = 
  | 'CONTROLS' 
  | 'CAMERA' 
  | 'DISPLAY' 
  | 'AUDIO' 
  | 'LANGUAGE' 
  | 'ONLINE';
