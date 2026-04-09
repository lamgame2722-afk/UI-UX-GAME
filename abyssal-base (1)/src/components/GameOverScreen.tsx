import { motion } from 'motion/react';
import { GameStats } from '../types';
import { Skull, RotateCcw, Home } from 'lucide-react';

interface GameOverProps {
  stats: GameStats;
  onRetry: () => void;
  onMenu: () => void;
}

export default function GameOverScreen({ stats, onRetry, onMenu }: GameOverProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center p-20"
    >
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-16"
      >
        <Skull size={80} className="text-game-red mx-auto mb-6 animate-pulse" />
        <h1 className="text-8xl font-black italic tracking-tighter text-game-red">YOU DIED</h1>
        <p className="text-gray-500 tracking-[0.5em] font-bold mt-4">MISSION FAILED - PROTOCOL TERMINATED</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-8 w-full max-w-4xl mb-20">
        <StatCard label="SURVIVAL TIME" value={`${Math.floor(stats.survivalTime / 60)}m ${stats.survivalTime % 60}s`} />
        <StatCard label="ZOMBIES ELIMINATED" value={stats.kills.toString()} />
        <StatCard label="ACCURACY" value={`${stats.accuracy}%`} />
        <StatCard label="XP EARNED" value={`+${stats.xpGained}`} />
      </div>

      <div className="flex space-x-8">
        <button 
          onClick={onRetry}
          className="flex items-center space-x-4 px-12 py-6 bg-game-red text-black font-black italic tracking-tighter text-2xl hover:bg-game-red/90 transition-all"
        >
          <RotateCcw size={24} />
          <span>RETRY MISSION</span>
        </button>
        <button 
          onClick={onMenu}
          className="flex items-center space-x-4 px-12 py-6 bg-white/5 text-white font-black italic tracking-tighter text-2xl hover:bg-white/10 transition-all"
        >
          <Home size={24} />
          <span>MAIN MENU</span>
        </button>
      </div>
    </motion.div>
  );
}

function StatCard({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-white/5 border border-white/10 p-8 flex flex-col items-center justify-center space-y-2">
      <p className="text-xs font-mono text-gray-500 tracking-widest">{label}</p>
      <p className="text-4xl font-black italic tracking-tighter">{value}</p>
    </div>
  );
}
