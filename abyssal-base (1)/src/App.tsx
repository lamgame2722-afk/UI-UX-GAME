import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GameScreen, GameStats, Weapon, Character as CharacterType } from './types';
import SplashScreen from './components/SplashScreen';
import MainMenu from './components/MainMenu';
import SettingsMenu from './components/SettingsMenu';
import InGameHUD from './components/InGameHUD';
import PauseMenu from './components/PauseMenu';
import GameOverScreen from './components/GameOverScreen';
import LoadingScreen from './components/LoadingScreen';
import Inventory from './components/Inventory';
import Character from './components/Character';
import MissionSelect from './components/MissionSelect';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('SPLASH');
  const [previousScreen, setPreviousScreen] = useState<GameScreen | null>(null);
  const [stats, setStats] = useState<GameStats>({
    hp: 100,
    stamina: 100,
    hunger: 85,
    thirst: 70,
    noiseLevel: 0,
    wave: 1,
    zombiesRemaining: 24,
    survivalTime: 0,
    kills: 0,
    accuracy: 0,
    xpGained: 0
  });

  const [currentWeapon, setCurrentWeapon] = useState<Weapon>({
    id: 'm4a1',
    name: 'M4A1 CARBINE',
    type: 'primary',
    ammo: 30,
    maxAmmo: 30,
    reserve: 120,
    icon: '🔫'
  });

  const [selectedCharacter, setSelectedCharacter] = useState<CharacterType | null>(null);
  const [initialWeapons, setInitialWeapons] = useState<Weapon[]>([]);
  const [isWPressed, setIsWPressed] = useState(false);

  // Handle stamina simulation (W key)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'w') setIsWPressed(true);
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'w') setIsWPressed(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Stamina logic loop
  useEffect(() => {
    let interval: any;
    if (currentScreen === 'IN_GAME') {
      interval = setInterval(() => {
        setStats(prev => {
          let newStamina = prev.stamina;
          let newNoise = prev.noiseLevel;
          
          if (isWPressed) {
            newStamina = Math.max(0, prev.stamina - 1.5); // Consume stamina
            newNoise = Math.min(100, prev.noiseLevel + 10); // Noise increases when moving
          } else {
            newStamina = Math.min(100, prev.stamina + 0.5); // Regenerate stamina
            newNoise = Math.max(0, prev.noiseLevel - 5); // Noise decreases when still
          }
          
          // Add some jitter to noise
          if (newNoise > 0) {
            newNoise = Math.max(0, newNoise + (Math.random() * 4 - 2));
          }

          if (newStamina === prev.stamina && newNoise === prev.noiseLevel) return prev;
          return { ...prev, stamina: newStamina, noiseLevel: newNoise };
        });
      }, 50); // Run at 20fps for smooth updates
    }
    return () => clearInterval(interval);
  }, [currentScreen, isWPressed]);

  // Simulate game time
  useEffect(() => {
    let interval: any;
    if (currentScreen === 'IN_GAME') {
      interval = setInterval(() => {
        setStats(prev => ({
          ...prev,
          survivalTime: prev.survivalTime + 1
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [currentScreen]);

  const handleStartGame = () => {
    setCurrentScreen('LOADING');
    setTimeout(() => {
      setCurrentScreen('IN_GAME');
    }, 3000);
  };

  const handleGameOver = () => {
    setCurrentScreen('GAME_OVER');
  };

  const handleResume = () => {
    setCurrentScreen('IN_GAME');
  };

  const handleQuit = () => {
    setCurrentScreen('MAIN_MENU');
  };

  const navigateTo = (screen: GameScreen) => {
    setPreviousScreen(currentScreen);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (previousScreen) {
      setCurrentScreen(previousScreen);
      setPreviousScreen(null);
    } else {
      setCurrentScreen('MAIN_MENU');
    }
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden game-cursor font-sans">
      {/* Global Background Image for Menus */}
      <AnimatePresence>
        {(currentScreen === 'MAIN_MENU' || currentScreen === 'SETTINGS' || currentScreen === 'SPLASH' || currentScreen === 'CHARACTER' || currentScreen === 'MISSION_SELECT') && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-0"
          >
            <img 
              src="https://storage.googleapis.com/static.miraiproject.io/ais-assets/ais-dev-ktsitpn5o6dqlj2qxqdxoi-18691910550.asia-east1.run.app/user_uploads/1744083220000.png" 
              alt="Global Background" 
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
            {/* Atmospheric Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent opacity-80" />
            <div className="absolute inset-0 bg-game-red/5 mix-blend-overlay" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,20,20,0.5)_0%,rgba(0,0,0,1)_100%)] pointer-events-none" />
      <div className="scanline pointer-events-none" />
      
      <AnimatePresence mode="wait">
        {currentScreen === 'SPLASH' && (
          <motion.div key="splash" className="absolute inset-0">
            <SplashScreen onComplete={() => setCurrentScreen('MAIN_MENU')} />
          </motion.div>
        )}
        
        {currentScreen === 'MAIN_MENU' && (
          <motion.div key="main-menu" className="absolute inset-0">
            <MainMenu 
              onMission={() => navigateTo('MISSION_SELECT')} 
              onSettings={() => navigateTo('SETTINGS')}
              onCharacter={() => navigateTo('CHARACTER')}
            />
          </motion.div>
        )}

        {currentScreen === 'LOADING' && (
          <motion.div key="loading" className="absolute inset-0">
            <LoadingScreen />
          </motion.div>
        )}

        {currentScreen === 'IN_GAME' && (
          <motion.div key="hud" className="absolute inset-0">
            <InGameHUD 
              stats={stats} 
              weapon={currentWeapon}
              onPause={() => setCurrentScreen('PAUSE')}
              onInventory={() => setCurrentScreen('INVENTORY')}
              onQuickHeal={() => {
                setStats(prev => ({ ...prev, hp: Math.min(100, prev.hp + 20) }));
              }}
              onDeath={handleGameOver}
            />
          </motion.div>
        )}

        {currentScreen === 'INVENTORY' && (
          <Inventory onClose={() => setCurrentScreen('IN_GAME')} />
        )}

        {currentScreen === 'PAUSE' && (
          <motion.div key="pause" className="absolute inset-0">
            <PauseMenu 
              onResume={handleResume} 
              onSettings={() => navigateTo('SETTINGS')}
              onQuit={handleQuit}
            />
          </motion.div>
        )}

        {currentScreen === 'GAME_OVER' && (
          <motion.div key="game-over" className="absolute inset-0">
            <GameOverScreen 
              stats={stats} 
              onRetry={handleStartGame} 
              onMenu={handleQuit} 
            />
          </motion.div>
        )}

        {currentScreen === 'SETTINGS' && (
          <motion.div key="settings" className="absolute inset-0">
            <SettingsMenu onBack={goBack} />
          </motion.div>
        )}

        {currentScreen === 'CHARACTER' && (
          <motion.div key="character" className="absolute inset-0">
            <Character 
              onBack={goBack} 
              selectedCharacter={selectedCharacter}
              onSelectCharacter={setSelectedCharacter}
              initialWeapons={initialWeapons}
              onSelectWeapons={setInitialWeapons}
            />
          </motion.div>
        )}

        {currentScreen === 'MISSION_SELECT' && (
          <motion.div key="mission-select" className="absolute inset-0">
            <MissionSelect 
              onBack={goBack}
              onNewMission={handleStartGame}
              onContinueMission={(id) => {
                console.log('Continuing mission:', id);
                handleStartGame();
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Vignette */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.8)]" />
    </div>
  );
}
