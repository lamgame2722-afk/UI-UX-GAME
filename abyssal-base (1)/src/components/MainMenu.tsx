import { motion } from 'motion/react';
import { Play, Shield, Settings, LogOut, User } from 'lucide-react';

interface MainMenuProps {
  onMission: () => void;
  onSettings: () => void;
  onCharacter: () => void;
}

export default function MainMenu({ onMission, onSettings, onCharacter }: MainMenuProps) {
  const menuItems = [
    { label: 'MISSION', icon: Play, action: onMission, primary: true },
    { label: 'CHARACTER', icon: User, action: onCharacter },
    { label: 'SETTINGS', icon: Settings, action: onSettings },
    { label: 'QUIT TO DESKTOP', icon: LogOut, action: () => {} },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="absolute inset-0 flex items-center px-20 z-10"
    >
      <div className="flex flex-col space-y-4 w-96">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-7xl font-black tracking-tighter italic leading-none">
            ABYSSAL<br/>
            <span className="text-game-red">BASE</span>
          </h1>
          <div className="h-1 w-24 bg-game-red mt-4" />
        </motion.div>

        {menuItems.map((item, index) => (
          <motion.button
            key={item.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={item.action}
            className={`
              group relative flex items-center space-x-4 px-6 py-4 text-left transition-all duration-200
              ${item.primary ? 'bg-game-red text-black' : 'hover:bg-white/5 text-gray-400 hover:text-white'}
              clip-path-polygon-[0_0,100%_0,95%_100%,0_100%]
            `}
            style={{ clipPath: 'polygon(0 0, 100% 0, 92% 100%, 0 100%)' }}
          >
            <item.icon size={20} className={item.primary ? 'text-black' : 'group-hover:text-game-red'} />
            <span className="text-xl font-black tracking-tighter italic">{item.label}</span>
            
            {!item.primary && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-game-red opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </motion.button>
        ))}
      </div>

      {/* Version & Info */}
      <div className="absolute bottom-10 right-10 text-right">
        <p className="text-gray-600 font-mono text-xs">BUILD VERSION: 0.8.4-BETA</p>
        <p className="text-gray-600 font-mono text-xs">REGION: ASIA-EAST-1</p>
      </div>
    </motion.div>
  );
}
