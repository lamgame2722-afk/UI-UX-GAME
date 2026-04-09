import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { 
  ChevronLeft, Plus, Play, Clock, Skull, MapPin, 
  ShieldAlert, Target, Zap, Info, ChevronRight,
  AlertTriangle, Radar
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Mission {
  id: string;
  name: string;
  location: string;
  wave: number;
  survivalTime: string;
  lastPlayed: string;
  difficulty: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  objectives: string[];
  threatLevel: number;
  status: 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';
  result?: {
    rank: string;
    score: number;
    reason?: string;
  };
}

interface MissionSelectProps {
  onBack: () => void;
  onNewMission: () => void;
  onContinueMission: (missionId: string) => void;
}

export default function MissionSelect({ onBack, onNewMission, onContinueMission }: MissionSelectProps) {
  const [activeTab, setActiveTab] = useState<'ACTIVE' | 'COMPLETED' | 'ARCHIVED'>('ACTIVE');
  const [selectedMissionId, setSelectedMissionId] = useState<string | null>('1');

  const savedMissions: Mission[] = [
    { 
      id: '1', 
      name: 'OPERATION: NIGHTFALL', 
      location: 'SECTOR-7 ABYSS', 
      wave: 12, 
      survivalTime: '45:20',
      lastPlayed: '2 HOURS AGO',
      difficulty: 'HIGH',
      threatLevel: 85,
      objectives: ['SECURE DATA CORE', 'ELIMINATE ALPHA THREAT', 'EXTRACT VIA ROOFTOP'],
      status: 'ACTIVE'
    },
    { 
      id: '2', 
      name: 'RECON: ABANDONED LAB', 
      location: 'BIO-HAZARD ZONE', 
      wave: 5, 
      survivalTime: '12:15',
      lastPlayed: 'YESTERDAY',
      difficulty: 'MEDIUM',
      threatLevel: 45,
      objectives: ['RETRIEVE VIRAL SAMPLE', 'RESTORE POWER GRID'],
      status: 'ACTIVE'
    },
    {
      id: '3',
      name: 'CLEANUP: SECTOR 4',
      location: 'URBAN RUINS',
      wave: 20,
      survivalTime: '1:15:00',
      lastPlayed: '3 DAYS AGO',
      difficulty: 'MEDIUM',
      threatLevel: 0,
      objectives: ['CLEAR ALL INFECTED', 'ESTABLISH SAFE ZONE'],
      status: 'COMPLETED',
      result: { rank: 'S', score: 12500 }
    },
    {
      id: '4',
      name: 'EXTRACTION: POINT B',
      location: 'DOCKYARDS',
      wave: 8,
      survivalTime: '22:40',
      lastPlayed: '1 WEEK AGO',
      difficulty: 'EXTREME',
      threatLevel: 100,
      objectives: ['RESCUE VIP', 'DEFEND EXTRACTION POINT'],
      status: 'ARCHIVED',
      result: { rank: 'F', score: 1200, reason: 'SQUAD WIPED' }
    }
  ];

  const filteredMissions = savedMissions.filter(m => m.status === activeTab);
  const selectedMission = savedMissions.find(m => m.id === selectedMissionId);

  const handleTabChange = (tab: 'ACTIVE' | 'COMPLETED' | 'ARCHIVED') => {
    setActiveTab(tab);
    const firstInTab = savedMissions.find(m => m.status === tab);
    setSelectedMissionId(firstInTab?.id || null);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xl flex flex-col overflow-hidden"
    >
      {/* Top Navigation Bar */}
      <div className="h-20 border-b border-white/10 flex items-center px-12 justify-between bg-black/40">
        <div className="flex items-center space-x-12">
          <div className="flex items-center space-x-6">
            <button 
              onClick={onBack}
              className="group flex items-center space-x-2 text-game-red hover:text-white transition-colors"
            >
              <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-xs font-black tracking-[0.3em]">BACK</span>
            </button>
            <div className="h-8 w-[1px] bg-white/10" />
            <h2 className="text-3xl font-black italic tracking-tighter">MISSION <span className="text-game-red">CONTROL</span></h2>
          </div>
          
          <nav className="flex space-x-8">
            {(['ACTIVE', 'COMPLETED', 'ARCHIVED'] as const).map((tab) => (
              <button 
                key={tab} 
                onClick={() => handleTabChange(tab)}
                className={cn(
                  "text-[10px] font-black tracking-[0.2em] transition-colors uppercase",
                  activeTab === tab ? "text-game-red" : "text-gray-500 hover:text-white"
                )}
              >
                {tab === 'ACTIVE' ? 'ACTIVE OPERATIONS' : tab}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center space-x-6">
          <div className="text-right">
            <p className="text-[9px] font-black text-gray-500 tracking-widest">SYSTEM STATUS</p>
            <p className="text-[10px] font-mono text-green-500">OPTIMAL // NO INTERFERENCE</p>
          </div>
          <Radar size={20} className="text-game-red animate-pulse" />
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Mission List */}
        <div className="w-[450px] border-r border-white/10 flex flex-col bg-black/20">
          <div className="p-8 border-b border-white/10">
            <button 
              onClick={onNewMission}
              className="w-full group relative flex items-center justify-between px-6 py-5 bg-game-red text-black transition-all hover:bg-white hover:text-black overflow-hidden"
            >
              <div className="flex items-center space-x-4">
                <Plus size={20} className="font-black" />
                <span className="text-lg font-black italic tracking-tighter">INITIATE NEW MISSION</span>
              </div>
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              <div className="absolute bottom-0 left-0 h-[2px] bg-black/20 w-full" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
            <p className="text-[10px] font-black text-gray-600 tracking-[0.3em] px-2 mb-4 uppercase">
              {activeTab === 'ACTIVE' ? 'SAVED INSTANCES' : `${activeTab} RECORDS`}
            </p>
            {filteredMissions.length > 0 ? filteredMissions.map((mission) => (
              <button
                key={mission.id}
                onClick={() => setSelectedMissionId(mission.id)}
                className={cn(
                  "w-full text-left p-5 border transition-all relative group",
                  selectedMissionId === mission.id 
                    ? "bg-game-red/10 border-game-red/50" 
                    : "bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10"
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className={cn(
                    "text-lg font-black italic tracking-tight transition-colors",
                    selectedMissionId === mission.id ? "text-game-red" : "text-white"
                  )}>
                    {mission.name}
                  </h3>
                  <span className="text-[9px] font-mono text-gray-500">#{mission.id}</span>
                </div>
                <div className="flex items-center space-x-4 text-[10px] font-bold text-gray-500">
                  <div className="flex items-center space-x-1">
                    <MapPin size={10} />
                    <span>{mission.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={10} />
                    <span>{mission.lastPlayed}</span>
                  </div>
                </div>
                {selectedMissionId === mission.id && (
                  <motion.div layoutId="activeIndicator" className="absolute left-0 top-0 bottom-0 w-1 bg-game-red" />
                )}
              </button>
            )) : (
              <div className="p-12 text-center text-gray-700">
                <p className="text-[10px] font-black tracking-widest uppercase">NO RECORDS FOUND</p>
              </div>
            )}
          </div>
        </div>

        {/* Main Content: Mission Briefing */}
        <div className="flex-1 flex flex-col bg-gradient-to-br from-transparent to-game-red/5">
          <AnimatePresence mode="wait">
            {selectedMission ? (
              <motion.div
                key={selectedMission.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 p-16 flex flex-col"
              >
                <div className="flex justify-between items-start mb-12">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <span className={cn(
                        "px-3 py-1 text-[10px] font-black tracking-widest border",
                        selectedMission.difficulty === 'EXTREME' ? "border-game-red text-game-red bg-game-red/10" :
                        selectedMission.difficulty === 'HIGH' ? "border-orange-500 text-orange-500 bg-orange-500/10" :
                        "border-blue-500 text-blue-500 bg-blue-500/10"
                      )}>
                        {selectedMission.difficulty} RISK
                      </span>
                      <span className="text-gray-600 font-mono text-xs">// {selectedMission.location}</span>
                    </div>
                    <h1 className="text-6xl font-black italic tracking-tighter leading-none">
                      {selectedMission.name}
                    </h1>
                  </div>

                  <div className="flex space-x-8">
                    <StatBlock label="WAVE" value={selectedMission.wave} />
                    <StatBlock label="TIME" value={selectedMission.survivalTime} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-12 flex-1">
                  <div className="space-y-8">
                    <section className="space-y-4">
                      <div className="flex items-center space-x-3 text-game-red">
                        <Target size={18} />
                        <h4 className="text-sm font-black italic tracking-widest">MISSION OBJECTIVES</h4>
                      </div>
                      <div className="space-y-3">
                        {selectedMission.objectives.map((obj, i) => (
                          <div key={i} className="flex items-center space-x-4 bg-white/5 p-4 border border-white/5">
                            <div className="w-2 h-2 bg-game-red rotate-45" />
                            <span className="text-sm font-bold tracking-tight text-gray-300">{obj}</span>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-4">
                      <div className="flex items-center space-x-3 text-orange-500">
                        <AlertTriangle size={18} />
                        <h4 className="text-sm font-black italic tracking-widest">THREAT ANALYSIS</h4>
                      </div>
                      <div className="bg-white/5 p-6 border border-white/5 space-y-4">
                        <div className="flex justify-between items-end">
                          <span className="text-[10px] font-black text-gray-500 tracking-widest">INTENSITY LEVEL</span>
                          <span className="text-xl font-mono font-black text-orange-500">{selectedMission.threatLevel}%</span>
                        </div>
                        <div className="h-2 bg-white/10 overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${selectedMission.threatLevel}%` }}
                            className="h-full bg-orange-500"
                          />
                        </div>
                        <p className="text-[10px] text-gray-500 leading-relaxed font-medium">
                          SENSORS INDICATE HIGH CONCENTRATION OF CLASS-4 INFECTED IN THE PERIMETER. 
                          EXTREME CAUTION IS ADVISED DURING EXTRACTION PHASE.
                        </p>
                      </div>
                    </section>
                  </div>

                  <div className="space-y-8">
                    <div className="aspect-video bg-black/40 border border-white/10 relative overflow-hidden group">
                      <img 
                        src={`https://picsum.photos/seed/${selectedMission.id}/800/450`} 
                        className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-700"
                        alt="Mission Preview"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                        <span className="text-[10px] font-mono text-red-500 font-bold">LIVE FEED // SECTOR-7</span>
                      </div>
                    </div>

                    <div className="bg-game-red/5 border border-game-red/20 p-8 flex flex-col items-center justify-center text-center space-y-6">
                      {selectedMission.status === 'ACTIVE' ? (
                        <>
                          <div className="space-y-2">
                            <h4 className="text-xl font-black italic tracking-tight">READY FOR DEPLOYMENT?</h4>
                            <p className="text-xs text-gray-500 font-bold">ALL SYSTEMS ARE GO. CONFIRM TO START MISSION.</p>
                          </div>
                          <button 
                            onClick={() => onContinueMission(selectedMission.id)}
                            className="w-full py-5 bg-game-red text-black font-black italic text-xl tracking-tighter hover:bg-white transition-all flex items-center justify-center space-x-4"
                          >
                            <Play size={24} fill="currentColor" />
                            <span>RESUME OPERATION</span>
                          </button>
                        </>
                      ) : (
                        <div className="w-full space-y-6">
                          <div className="space-y-2">
                            <h4 className={cn(
                              "text-2xl font-black italic tracking-tight uppercase",
                              selectedMission.status === 'COMPLETED' ? "text-green-500" : "text-gray-500"
                            )}>
                              {selectedMission.status === 'COMPLETED' ? 'MISSION SUCCESS' : 'MISSION ABORTED'}
                            </h4>
                            <p className="text-[10px] text-gray-500 font-bold tracking-widest">
                              {selectedMission.status === 'COMPLETED' ? 'ALL OBJECTIVES ACHIEVED' : `TERMINATION REASON: ${selectedMission.result?.reason || 'UNKNOWN'}`}
                            </p>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/5 p-4 border border-white/10">
                              <p className="text-[8px] font-black text-gray-500 tracking-widest uppercase mb-1">FINAL RANK</p>
                              <p className={cn(
                                "text-4xl font-black italic",
                                selectedMission.result?.rank === 'S' ? "text-yellow-500" : "text-white"
                              )}>{selectedMission.result?.rank}</p>
                            </div>
                            <div className="bg-white/5 p-4 border border-white/10">
                              <p className="text-[8px] font-black text-gray-500 tracking-widest uppercase mb-1">SCORE</p>
                              <p className="text-2xl font-mono font-black">{selectedMission.result?.score.toLocaleString()}</p>
                            </div>
                          </div>

                          <button 
                            disabled
                            className="w-full py-4 bg-white/5 border border-white/10 text-gray-500 font-black italic text-sm tracking-tighter cursor-not-allowed uppercase"
                          >
                            RECORDS LOCKED
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-600">
                <div className="text-center space-y-4">
                  <Info size={48} className="mx-auto opacity-20" />
                  <p className="text-sm font-black tracking-widest">SELECT A MISSION TO VIEW BRIEFING</p>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="h-10 border-t border-white/10 bg-black/60 flex items-center px-12 justify-between text-[9px] font-mono text-gray-600">
        <div className="flex space-x-8">
          <span>ENCRYPTION: AES-256 ACTIVE</span>
          <span>LATENCY: 14MS</span>
          <span>UPTIME: 99.9%</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-game-red/50 animate-pulse">WAITING FOR COMMAND...</span>
          <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-2 h-1 bg-game-red/20" />)}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatBlock({ label, value }: { label: string, value: string | number }) {
  return (
    <div className="text-right">
      <p className="text-[10px] font-black text-gray-500 tracking-[0.2em]">{label}</p>
      <p className="text-3xl font-black italic text-white">{value}</p>
    </div>
  );
}
