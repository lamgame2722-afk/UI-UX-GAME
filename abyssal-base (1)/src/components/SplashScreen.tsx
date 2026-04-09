import { motion } from 'motion/react';
import { useEffect } from 'react';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      // Auto-transition or wait for key
    }, 5000);
    
    const handleKey = () => onComplete();
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handleKey);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handleKey);
    };
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex flex-col items-center justify-center z-50 bg-black"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="w-24 h-24 bg-game-red rounded-full flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(255,62,62,0.5)]">
          <span className="text-4xl font-black text-black">AB</span>
        </div>
        <h2 className="text-gray-500 tracking-[0.5em] text-sm font-bold mb-2">ABYSSAL BASE STUDIO</h2>
        <h1 className="text-6xl font-black tracking-tighter text-white mb-12 italic">
          ABYSSAL <span className="text-game-red">BASE</span>
        </h1>
      </motion.div>

      <motion.div
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-20 text-gray-400 tracking-widest text-xs font-bold"
      >
        PRESS ANY KEY TO CONTINUE
      </motion.div>
    </motion.div>
  );
}
