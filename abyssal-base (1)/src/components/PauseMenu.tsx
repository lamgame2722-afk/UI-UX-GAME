import { motion } from 'motion/react';
import { Play, Settings, RotateCcw, LogOut } from 'lucide-react';

interface PauseMenuProps {
  onResume: () => void;
  onSettings: () => void;
  onQuit: () => void;
}

export default function PauseMenu({ onResume, onSettings, onQuit }: PauseMenuProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-40 bg-black/80 backdrop-blur-md flex items-center justify-center"
    >
      <div className="flex flex-col items-center space-y-8">
        <motion.h2 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-6xl font-black italic tracking-tighter mb-12"
        >
          PAUSED
        </motion.h2>

        <div className="flex flex-col space-y-4 w-80">
          <PauseButton icon={Play} label="RESUME" onClick={onResume} primary />
          <PauseButton icon={RotateCcw} label="RESTART LEVEL" onClick={() => window.location.reload()} />
          <PauseButton icon={Settings} label="SETTINGS" onClick={onSettings} />
          <PauseButton icon={LogOut} label="QUIT TO MENU" onClick={onQuit} />
        </div>

        <div className="mt-12 flex space-x-2">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="w-12 h-1 bg-game-red/20" />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function PauseButton({ icon: Icon, label, onClick, primary }: any) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center space-x-4 px-8 py-4 text-left transition-all
        ${primary ? 'bg-game-red text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'}
        font-black italic tracking-tighter text-xl
      `}
    >
      <Icon size={20} />
      <span>{label}</span>
    </button>
  );
}
