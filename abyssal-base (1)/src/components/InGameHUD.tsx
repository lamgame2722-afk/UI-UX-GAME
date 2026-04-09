import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { GameStats, Weapon } from '../types';
import { Shield, Activity, Zap, Crosshair, Map as MapIcon, Clock, Pause, Heart, Briefcase, Droplets, Utensils, Volume2 } from 'lucide-react';

interface HUDProps {
  stats: GameStats;
  weapon: Weapon;
  onPause: () => void;
  onInventory: () => void;
  onQuickHeal: () => void;
  onDeath: () => void;
}

export default function InGameHUD({ stats, weapon, onPause, onInventory, onQuickHeal }: HUDProps) {
  const [bpm, setBpm] = useState(72);
  const [isChatVisible, setIsChatVisible] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onPause();
      }
      if (e.key.toLowerCase() === 'b') {
        onInventory();
      }
      if (e.key.toLowerCase() === 'h') {
        onQuickHeal();
      }
      if (e.key === 'Enter') {
        setIsChatVisible(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onPause, onInventory]);

  // Simulate heart rate
  useEffect(() => {
    const interval = setInterval(() => {
      setBpm(prev => prev + (Math.random() > 0.5 ? 1 : -1));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none p-10 flex flex-col justify-between z-20">
      {/* Top Section */}
      <div className="flex justify-between items-start">
        {/* Minimap (Moved to Top Left) */}
        <div className="w-48 h-48 bg-black/50 border border-white/10 relative overflow-hidden pointer-events-auto">
          <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/map/200/200')] bg-cover" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-game-cyan rounded-full animate-ping" />
          </div>
          <div className="absolute top-2 right-2">
            <MapIcon size={16} className="text-gray-500" />
          </div>
          {/* Radar sweep */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-game-cyan/5 to-transparent origin-center animate-[spin_4s_linear_infinite]" />
        </div>

        {/* Controls (Top Right) */}
        <div className="flex flex-col items-end space-y-4 pointer-events-auto">
          <div className="flex space-x-2">
            <button 
              onClick={onQuickHeal}
              className="w-10 h-10 bg-black/50 border border-white/10 flex items-center justify-center hover:bg-game-green/20 transition-colors text-game-green"
              title="Quick Heal (H)"
            >
              <Heart size={18} />
            </button>
            <button 
              onClick={onInventory}
              className="w-10 h-10 bg-black/50 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
              title="Inventory (B)"
            >
              <Briefcase size={18} />
            </button>
            <button 
              onClick={onPause}
              className="w-10 h-10 bg-black/50 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
              title="Pause (Esc)"
            >
              <Pause size={18} />
            </button>
          </div>

          {/* Comms / Notification Box */}
          {isChatVisible && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-64 space-y-2"
            >
              <div className="flex items-center space-x-2 border-b border-white/10 pb-1">
                <div className="w-1 h-3 bg-game-red" />
                <span className="text-[8px] font-black tracking-[0.2em] text-gray-500 italic uppercase">Tactical Comms</span>
              </div>
              <div className="bg-black/40 border border-white/5 p-3 space-y-3 h-48 overflow-y-auto custom-scrollbar">
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-game-cyan tracking-wider">[HQ]</p>
                  <p className="text-[10px] text-gray-300 leading-tight font-medium">OPERATOR, SECTOR 4 IS COMPROMISED. PROCEED WITH CAUTION.</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-game-yellow tracking-wider">[SQUAD_LEAD]</p>
                  <p className="text-[10px] text-gray-300 leading-tight font-medium">RELOADING! COVER THE WEST FLANK!</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-game-red tracking-wider">[SYSTEM]</p>
                  <p className="text-[10px] text-game-red/80 leading-tight font-bold italic">WARNING: RADIATION LEVELS RISING IN LOWER DECKS.</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-game-green tracking-wider">[PLAYER_3]</p>
                  <p className="text-[10px] text-gray-300 leading-tight font-medium">I'VE FOUND THE KEYCARD. HEADING TO EXTRACTION.</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 bg-black/60 border border-white/10 px-3 py-1.5">
                <span className="text-[9px] font-black text-game-red tracking-widest italic">COMMS:</span>
                <div className="flex-1 h-3 bg-white/5 rounded-sm" />
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Center Section (Crosshair & Stamina) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
        <div className="relative w-12 h-12">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-game-green/50" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-game-green/50" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-0.5 bg-game-green/50" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-0.5 bg-game-green/50" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-game-green rounded-full" />
        </div>

        {/* Type 7 Style Stamina Bar (Thinner & Wider Crescent) */}
        <AnimatePresence>
          {stats.stamina < 100 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute pointer-events-none w-48 h-48"
            >
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <defs>
                  <mask id="staminaMask">
                    <motion.path
                      d="M 50 95 A 45 45 0 0 0 50 5"
                      fill="none"
                      stroke="white"
                      strokeWidth="10"
                      strokeLinecap="round"
                      pathLength="100"
                      animate={{ strokeDasharray: `${stats.stamina} 100` }}
                      transition={{ duration: 0.1, ease: "linear" }}
                    />
                  </mask>
                </defs>

                {/* Background Crescent (Thinner & Wider) */}
                <path
                  d="M 50 5 A 45 45 0 0 1 50 95 A 49 49 0 0 0 50 5 Z"
                  fill="rgba(0,0,0,0.5)"
                  className="stroke-white/5"
                  strokeWidth="0.5"
                />

                {/* Progress Crescent */}
                <path
                  d="M 50 5 A 45 45 0 0 1 50 95 A 49 49 0 0 0 50 5 Z"
                  fill="#ffcc00"
                  mask="url(#staminaMask)"
                />
              </svg>
              {/* Stamina Icon (Positioned relative to wider arc) */}
              <div className="absolute top-1/2 -translate-y-1/2 -right-1">
                <Zap size={12} className="text-game-yellow/80" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Interaction Prompt */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 flex flex-col items-center space-y-2"
        >
          <div className="px-4 py-1 bg-white text-black font-black text-xs tracking-widest">
            [E] SEARCH CRATE
          </div>
        </motion.div>
      </div>

      {/* Bottom Section */}
      <div className="flex justify-between items-end">
        {/* Vitals (Compact Modern Stack) */}
        <div className="flex flex-col space-y-3 bg-black/40 border border-white/10 p-4 backdrop-blur-md">
          {/* HP & Heart Rate Row */}
          <div className="flex items-center space-x-4">
            <div className="relative flex items-center justify-center w-10 h-10 bg-game-red/20 border border-game-red/40">
              <Heart className="text-game-red animate-pulse" size={20} />
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="flex justify-between items-end leading-none">
                <span className="text-[9px] font-black text-white/50 tracking-widest uppercase italic">Integrity</span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-[10px] font-mono text-game-red font-bold">{bpm} BPM</span>
                  <span className="text-xl font-black italic text-white tracking-tighter">{stats.hp}%</span>
                </div>
              </div>
              <div className="w-64 h-2.5 bg-white/5 p-0.5 relative overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.hp}%` }}
                  className="h-full bg-game-red" 
                />
                {stats.hp < 30 && (
                  <motion.div 
                    animate={{ opacity: [0.1, 0.4, 0.1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="absolute inset-0 bg-white"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Survival Row (Hunger & Thirst) */}
          <div className="flex space-x-3">
            {/* Hunger */}
            <div className="flex-1 flex items-center space-x-2 bg-white/5 px-3 py-1.5 border border-white/5">
              <Utensils size={12} className="text-orange-400/70" />
              <div className="flex-1 space-y-1">
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${stats.hunger}%` }}
                    className="h-full bg-orange-400/80"
                  />
                </div>
                <div className="flex justify-between text-[7px] font-black text-gray-500 tracking-widest uppercase">
                  <span>Food</span>
                  <span>{Math.round(stats.hunger)}%</span>
                </div>
              </div>
            </div>

            {/* Thirst */}
            <div className="flex-1 flex items-center space-x-2 bg-white/5 px-3 py-1.5 border border-white/5">
              <Droplets size={12} className="text-blue-400/70" />
              <div className="flex-1 space-y-1">
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${stats.thirst}%` }}
                    className="h-full bg-blue-400/80"
                  />
                </div>
                <div className="flex justify-between text-[7px] font-black text-gray-500 tracking-widest uppercase">
                  <span>Water</span>
                  <span>{Math.round(stats.thirst)}%</span>
                </div>
              </div>
            </div>

            {/* Noise Level */}
            <div className="flex-1 flex items-center space-x-2 bg-white/5 px-3 py-1.5 border border-white/5">
              <Volume2 size={12} className={stats.noiseLevel > 70 ? "text-game-red" : "text-game-cyan/70"} />
              <div className="flex-1 space-y-1">
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden flex space-x-0.5">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ 
                        backgroundColor: i * 10 < stats.noiseLevel 
                          ? (stats.noiseLevel > 70 ? "#ff3e3e" : "#00f3ff") 
                          : "rgba(255,255,255,0.05)" 
                      }}
                      className="flex-1 h-full"
                    />
                  ))}
                </div>
                <div className="flex justify-between text-[7px] font-black text-gray-500 tracking-widest uppercase">
                  <span>Noise</span>
                  <span className={stats.noiseLevel > 70 ? "text-game-red" : ""}>{Math.round(stats.noiseLevel)}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Weapon Info */}
        <div className="flex items-end space-x-6">
          <div className="flex flex-col items-end space-y-2">
            <div className="flex items-center space-x-4 bg-black/50 border border-white/10 px-8 py-4">
              <div className="text-right">
                <p className="text-xs font-black italic text-game-red tracking-widest">{weapon.name}</p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-6xl font-black italic tracking-tighter">{weapon.ammo}</span>
                  <span className="text-2xl font-bold text-gray-500 italic">/ {weapon.reserve}</span>
                </div>
              </div>
              <div className="text-5xl opacity-50 grayscale">{weapon.icon}</div>
            </div>
            
            <div className="flex space-x-2">
              <div className="px-3 py-1 bg-game-red/20 border border-game-red/50 text-[10px] font-bold tracking-widest text-game-red">AUTO</div>
              <div className="px-3 py-1 bg-black/50 border border-white/10 text-[10px] font-bold tracking-widest text-gray-500">SUPPRESSED</div>
            </div>
          </div>

          <div className="flex flex-col space-y-2">
            <div className="w-16 h-16 bg-black/50 border border-white/10 flex items-center justify-center relative group">
              <div className="text-2xl">🩹</div>
              <div className="absolute bottom-1 right-1 text-[10px] font-mono font-bold">3</div>
            </div>
            <div className="w-16 h-16 bg-black/50 border border-white/10 flex items-center justify-center relative">
              <div className="text-2xl">💣</div>
              <div className="absolute bottom-1 right-1 text-[10px] font-mono font-bold">2</div>
            </div>
          </div>
        </div>
      </div>

      {/* Killfeed */}
      <div className="absolute bottom-64 left-10 flex flex-col space-y-1">
        <div className="text-[10px] font-bold tracking-widest text-game-green/80">PLAYER_1 <span className="text-white">ELIMINATED</span> ZOMBIE_STALKER</div>
        <div className="text-[10px] font-bold tracking-widest text-game-red/80">PLAYER_2 <span className="text-white">WAS MAULED BY</span> ZOMBIE_BRUTE</div>
      </div>
    </div>
  );
}
