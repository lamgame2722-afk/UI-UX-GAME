import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const tips = [
    "AIM FOR THE HEAD TO CONSERVE AMMO.",
    "STAY MOBILE. A CORNERED SOLDIER IS A DEAD SOLDIER.",
    "USE GRENADES TO CLEAR CROWDS OF STALKERS.",
    "SCAVENGE FOR SUPPLIES IN ABANDONED CRATES.",
    "KEEP AN EYE ON YOUR STAMINA BEFORE SPRINTING."
  ];
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => Math.min(prev + Math.random() * 15, 100));
    }, 300);
    
    const tipInterval = setInterval(() => {
      setTipIndex(prev => (prev + 1) % tips.length);
    }, 2000);

    return () => {
      clearInterval(interval);
      clearInterval(tipInterval);
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 bg-black flex flex-col justify-end p-20"
    >
      <div className="absolute inset-0 opacity-30">
        <img 
          src="https://picsum.photos/seed/zombie-apocalypse/1920/1080?grayscale" 
          alt="Loading Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-2xl">
        <motion.div
          key={tipIndex}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="mb-8"
        >
          <p className="text-game-red font-black text-xs tracking-[0.3em] mb-2">TACTICAL TIP</p>
          <p className="text-2xl font-black italic tracking-tighter text-white">{tips[tipIndex]}</p>
        </motion.div>

        <div className="space-y-2">
          <div className="flex justify-between items-end">
            <p className="text-xs font-mono text-gray-500 tracking-widest">INITIALIZING PROTOCOL...</p>
            <p className="text-xl font-black font-mono italic text-game-red">{Math.floor(progress)}%</p>
          </div>
          <div className="w-full h-1 bg-white/10 overflow-hidden">
            <motion.div 
              className="h-full bg-game-red"
              animate={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
