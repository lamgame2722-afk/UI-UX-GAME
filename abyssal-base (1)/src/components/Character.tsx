import { motion } from 'motion/react';
import { ChevronLeft, Shield, Zap, Target, Activity, User, Sword, Crosshair, Check } from 'lucide-react';
import { Character as CharacterType, Weapon } from '../types';
import { cn } from '../lib/utils';

interface CharacterProps {
  onBack: () => void;
  selectedCharacter: CharacterType | null;
  onSelectCharacter: (char: CharacterType) => void;
  initialWeapons: Weapon[];
  onSelectWeapons: (weapons: Weapon[]) => void;
}

const AVAILABLE_CHARACTERS: CharacterType[] = [
  {
    id: 'ghost',
    name: 'GHOST',
    role: 'INFILTRATOR',
    description: 'SPECIALIZES IN STEALTH AND HIGH-PRECISION STRIKES. ENHANCED MOVEMENT SPEED.',
    avatar: 'https://storage.googleapis.com/static.miraiproject.io/ais-assets/ais-dev-ktsitpn5o6dqlj2qxqdxoi-18691910550.asia-east1.run.app/user_uploads/1744083220000.png',
    stats: { health: 80, stamina: 120, speed: 110 }
  },
  {
    id: 'tank',
    name: 'IRONCLAD',
    role: 'ENFORCER',
    description: 'HEAVILY ARMORED OPERATOR CAPABLE OF WITHSTANDING EXTREME DAMAGE.',
    avatar: 'https://storage.googleapis.com/static.miraiproject.io/ais-assets/ais-dev-ktsitpn5o6dqlj2qxqdxoi-18691910550.asia-east1.run.app/user_uploads/1744083220000.png',
    stats: { health: 150, stamina: 70, speed: 80 }
  },
  {
    id: 'medic',
    name: 'REMEDY',
    role: 'SUPPORT',
    description: 'FIELD MEDIC WITH ADVANCED KNOWLEDGE OF BIOLOGICAL RECOVERY SYSTEMS.',
    avatar: 'https://storage.googleapis.com/static.miraiproject.io/ais-assets/ais-dev-ktsitpn5o6dqlj2qxqdxoi-18691910550.asia-east1.run.app/user_uploads/1744083220000.png',
    stats: { health: 100, stamina: 100, speed: 100 }
  }
];

const AVAILABLE_WEAPONS: Weapon[] = [
  { id: 'm4a1', name: 'M4A1 CARBINE', type: 'primary', ammo: 30, maxAmmo: 30, reserve: 120, icon: '🔫' },
  { id: 'ak47', name: 'AK-47 RIFLE', type: 'primary', ammo: 30, maxAmmo: 30, reserve: 90, icon: '🔫' },
  { id: 'mp5', name: 'MP5 SMG', type: 'primary', ammo: 30, maxAmmo: 30, reserve: 150, icon: '🔫' },
  { id: 'glock', name: 'G17 PISTOL', type: 'secondary', ammo: 17, maxAmmo: 17, reserve: 51, icon: '🔫' },
  { id: 'deagle', name: 'DESERT EAGLE', type: 'secondary', ammo: 7, maxAmmo: 7, reserve: 21, icon: '🔫' },
  { id: 'knife', name: 'COMBAT KNIFE', type: 'melee', ammo: 0, maxAmmo: 0, reserve: 0, icon: '🔪' }
];

export default function Character({ 
  onBack, 
  selectedCharacter, 
  onSelectCharacter, 
  initialWeapons, 
  onSelectWeapons 
}: CharacterProps) {
  
  const toggleWeapon = (weapon: Weapon) => {
    if (initialWeapons.find(w => w.id === weapon.id)) {
      onSelectWeapons(initialWeapons.filter(w => w.id !== weapon.id));
    } else if (initialWeapons.length < 2) {
      onSelectWeapons([...initialWeapons, weapon]);
    }
  };

  const currentChar = selectedCharacter || AVAILABLE_CHARACTERS[0];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xl flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="h-24 border-b border-white/10 flex items-center px-12 justify-between bg-black/40">
        <div className="flex items-center space-x-8">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-game-red"
          >
            <ChevronLeft size={32} />
          </button>
          <h2 className="text-4xl font-black italic tracking-tighter uppercase">OPERATOR SELECT</h2>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-[10px] font-black text-gray-500 tracking-widest uppercase">DEPLOYMENT STATUS</p>
            <p className="font-mono text-sm text-game-red uppercase">READY FOR MISSION</p>
          </div>
          <div className="w-12 h-12 bg-game-red/20 rounded-full flex items-center justify-center border border-game-red/50">
            <User size={24} className="text-game-red" />
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Column: Character Selection */}
        <div className="w-1/4 border-r border-white/10 flex flex-col bg-black/20">
          <div className="p-8 border-b border-white/10">
            <h3 className="text-xs font-black text-gray-500 tracking-[0.3em] uppercase">AVAILABLE OPERATORS</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {AVAILABLE_CHARACTERS.map((char) => (
              <button
                key={char.id}
                onClick={() => onSelectCharacter(char)}
                className={cn(
                  "w-full text-left p-6 border transition-all relative group",
                  currentChar.id === char.id 
                    ? "bg-game-red/10 border-game-red/50" 
                    : "bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10"
                )}
              >
                <div className="flex justify-between items-center mb-1">
                  <h4 className={cn(
                    "text-xl font-black italic tracking-tighter transition-colors uppercase",
                    currentChar.id === char.id ? "text-game-red" : "text-white"
                  )}>
                    {char.name}
                  </h4>
                  {currentChar.id === char.id && <Check size={16} className="text-game-red" />}
                </div>
                <p className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">{char.role}</p>
                {currentChar.id === char.id && (
                  <motion.div layoutId="activeChar" className="absolute left-0 top-0 bottom-0 w-1 bg-game-red" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Center: Character Detail & Preview */}
        <div className="flex-1 flex flex-col bg-gradient-to-br from-transparent to-game-red/5 p-12 overflow-y-auto custom-scrollbar">
          <div className="flex justify-between items-start mb-12">
            <div className="space-y-4 max-w-xl">
              <div className="flex items-center space-x-3">
                <span className="px-3 py-1 text-[10px] font-black tracking-widest border border-game-red text-game-red bg-game-red/10 uppercase">
                  {currentChar.role}
                </span>
                <span className="text-gray-600 font-mono text-xs uppercase">// OPERATOR PROFILE</span>
              </div>
              <h1 className="text-7xl font-black italic tracking-tighter leading-none uppercase">
                {currentChar.name}
              </h1>
              <p className="text-gray-400 text-sm font-medium leading-relaxed uppercase tracking-tight">
                {currentChar.description}
              </p>
            </div>

            <div className="space-y-6 w-64">
              <h4 className="text-xs font-black text-gray-500 tracking-[0.2em] uppercase">VITAL METRICS</h4>
              <StatBar label="HEALTH" value={currentChar.stats.health} max={200} color="bg-green-500" />
              <StatBar label="STAMINA" value={currentChar.stats.stamina} max={200} color="bg-yellow-500" />
              <StatBar label="SPEED" value={currentChar.stats.speed} max={200} color="bg-blue-500" />
            </div>
          </div>

          <div className="flex-1 relative flex items-center justify-center min-h-[400px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.05)_0%,transparent_70%)]" />
            <motion.div 
              key={currentChar.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative z-10"
            >
              <User size={350} className="text-white/10 stroke-[0.5]" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-80 h-[500px] border border-game-red/20 rounded-full blur-3xl opacity-20" />
              </div>
            </motion.div>
            
            {/* Scanning Effect */}
            <motion.div 
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-[1px] bg-game-red/30 z-20 shadow-[0_0_15px_rgba(220,38,38,0.5)]"
            />
          </div>
        </div>

        {/* Right Column: Weapon Selection */}
        <div className="w-1/4 border-l border-white/10 flex flex-col bg-black/20">
          <div className="p-8 border-b border-white/10">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-gray-500 tracking-[0.3em] uppercase">INITIAL LOADOUT</h3>
              <span className="text-[10px] font-black text-game-red uppercase">{initialWeapons.length}/2 SELECTED</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {AVAILABLE_WEAPONS.map((weapon) => {
              const isSelected = initialWeapons.find(w => w.id === weapon.id);
              return (
                <button
                  key={weapon.id}
                  onClick={() => toggleWeapon(weapon)}
                  className={cn(
                    "w-full text-left p-5 border transition-all relative group",
                    isSelected 
                      ? "bg-game-red/10 border-game-red/50" 
                      : "bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10"
                  )}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className={cn(
                        "text-sm font-black italic tracking-tight transition-colors uppercase",
                        isSelected ? "text-game-red" : "text-white"
                      )}>
                        {weapon.name}
                      </h4>
                      <p className="text-[9px] font-bold text-gray-600 tracking-widest uppercase">{weapon.type}</p>
                    </div>
                    <span className="text-xl">{weapon.icon}</span>
                  </div>
                  {isSelected && (
                    <div className="absolute right-2 top-2">
                      <Check size={12} className="text-game-red" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          <div className="p-8 border-t border-white/10">
            <button 
              onClick={onBack}
              disabled={initialWeapons.length === 0}
              className="w-full py-4 bg-game-red text-black font-black italic tracking-tighter hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase"
            >
              CONFIRM SELECTION
            </button>
          </div>
        </div>
      </div>

      {/* Footer Decoration */}
      <div className="h-10 border-t border-white/10 bg-black/60 flex items-center px-12 justify-between text-[9px] font-mono text-gray-600 uppercase">
        <div className="flex space-x-8">
          <span>OPERATOR: {currentChar.name}</span>
          <span>LOADOUT: {initialWeapons.map(w => w.name).join(' // ') || 'NONE'}</span>
        </div>
        <span className="text-game-red/50 animate-pulse">SYSTEMS ONLINE // READY FOR DEPLOYMENT</span>
      </div>
    </motion.div>
  );
}

function StatBar({ label, value, max, color }: { label: string, value: number, max: number, color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <span className="text-[9px] font-black text-gray-500 tracking-widest uppercase">{label}</span>
        <span className="text-xs font-mono font-bold text-white">{value}</span>
      </div>
      <div className="h-1 bg-white/10 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${(value / max) * 100}%` }}
          className={cn("h-full", color)}
        />
      </div>
    </div>
  );
}
