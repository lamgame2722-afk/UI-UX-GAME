import { motion } from 'motion/react';
import { useState } from 'react';
import { ChevronLeft, Monitor, Gamepad2, Volume2, Globe, Eye } from 'lucide-react';
import { SettingsTab } from '../types';
import { cn } from '../lib/utils';

export default function SettingsMenu({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('CONTROLS');

  const tabs = [
    { id: 'CONTROLS', label: 'CONTROLS', icon: Gamepad2 },
    { id: 'CAMERA', label: 'CAMERA', icon: Eye },
    { id: 'DISPLAY', label: 'DISPLAY', icon: Monitor },
    { id: 'AUDIO', label: 'AUDIO', icon: Volume2 },
    { id: 'LANGUAGE', label: 'LANGUAGE', icon: Globe },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 bg-black/40 backdrop-blur-sm flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="h-24 border-b border-white/10 flex items-center px-12 justify-between">
        <div className="flex items-center space-x-8">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-game-red"
          >
            <ChevronLeft size={32} />
          </button>
          <h2 className="text-4xl font-black italic tracking-tighter">SETTINGS</h2>
        </div>
        <div className="flex space-x-1">
          {[1, 2, 3].map(i => <div key={i} className="w-1 h-8 bg-game-red/20" />)}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Tabs */}
        <div className="w-80 border-r border-white/10 py-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as SettingsTab)}
              className={cn(
                "w-full flex items-center space-x-4 px-12 py-4 text-left transition-all relative group",
                activeTab === tab.id ? "text-game-red bg-game-red/5" : "text-gray-500 hover:text-white"
              )}
            >
              <tab.icon size={18} />
              <span className="font-bold tracking-widest text-sm">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute right-0 top-0 bottom-0 w-1 bg-game-red" 
                />
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 p-16 overflow-y-auto custom-scrollbar">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl space-y-12"
          >
            <h3 className="text-2xl font-black italic text-game-red mb-8">{activeTab} SETTINGS</h3>
            
            {activeTab === 'CONTROLS' && (
              <div className="space-y-8">
                <SettingHeader label="INPUT CONFIGURATION" />
                <SettingRow label="MOUSE SENSITIVITY" type="slider" value={45} />
                <SettingRow label="INVERT Y-AXIS" type="toggle" value={false} />
                <SettingRow label="CONTROLLER VIBRATION" type="toggle" value={true} />
                <SettingRow label="ANALOG DEADZONE" type="slider" value={10} />
                <SettingRow label="BUTTON LAYOUT" type="select" options={['STANDARD', 'TACTICAL', 'LEFTY']} />
              </div>
            )}

            {activeTab === 'CAMERA' && (
              <div className="space-y-12 pb-20">
                <div className="space-y-6">
                  <SettingHeader label="VIEW CONFIGURATION" />
                  <SettingRow label="FIELD OF VIEW (FOV)" type="slider" value={90} min={60} max={120} />
                  <SettingRow label="FOV SCALING" type="toggle" value={true} description="AUTOMATICALLY ADJUST FOV WHEN SPRINTING OR AIMING" />
                </div>

                <div className="space-y-6">
                  <SettingHeader label="SENSITIVITY GENERAL" />
                  <SettingRow label="LOOK SENSITIVITY" type="slider" value={50} />
                  <SettingRow label="VERTICAL SENSITIVITY" type="slider" value={50} />
                  <div className="pl-6 space-y-6 border-l border-white/5">
                    <p className="text-[10px] font-black text-gray-600 tracking-[0.2em]">AIMING SENSITIVITY (ADS)</p>
                    <SettingRow label="IRON SIGHTS" type="slider" value={40} />
                    <SettingRow label="LOW ZOOM SCOPES (X2, X3)" type="slider" value={35} />
                    <SettingRow label="HIGH ZOOM SCOPES (X4, X8, X12)" type="slider" value={25} />
                  </div>
                  <SettingRow label="CURSOR SENSITIVITY" type="slider" value={60} />
                </div>

                <div className="space-y-6">
                  <SettingHeader label="CAMERA INVERSION" />
                  <SettingRow label="MOVEMENT CAMERA INVERSION" type="select" options={['NORMAL', 'INVERTED']} />
                  <SettingRow label="AIMING CAMERA INVERSION" type="select" options={['NORMAL', 'INVERTED']} />
                </div>

                <div className="space-y-6">
                  <SettingHeader label="MOVEMENT PHYSICS" />
                  <SettingRow label="CAMERA ACCELERATION" type="select" options={['NONE', 'STANDARD', 'CUSTOM CURVE']} />
                  <SettingRow label="CAMERA SMOOTHING" type="slider" value={20} />
                  <div className="pl-6 space-y-6 border-l border-white/5">
                    <p className="text-[10px] font-black text-gray-600 tracking-[0.2em]">CONTROLLER DEADZONE</p>
                    <SettingRow label="LEFT STICK DEADZONE" type="slider" value={10} />
                    <SettingRow label="RIGHT STICK DEADZONE" type="slider" value={10} />
                  </div>
                </div>

                <div className="space-y-6">
                  <SettingHeader label="IMMERSION EFFECTS" />
                  <SettingRow label="CAMERA WOBBLE / HEAD BOB" type="select" options={['OFF', 'LOW', 'HIGH']} />
                  <SettingRow label="SCREEN SHAKE" type="slider" value={80} />
                  <SettingRow label="MOTION BLUR INTERACTION" type="toggle" value={true} />
                  <SettingRow label="AUTO-CENTER" type="toggle" value={false} />
                </div>

                <div className="space-y-6">
                  <SettingHeader label="DYNAMIC ADJUSTMENTS" />
                  <SettingRow label="COVER CAMERA" type="toggle" value={true} />
                  <SettingRow label="EXECUTION CAMERA" type="toggle" value={true} />
                  <SettingRow label="RECOIL RECOVERY" type="toggle" value={true} />
                </div>
              </div>
            )}

            {activeTab === 'DISPLAY' && (
              <div className="space-y-8">
                <SettingRow label="DISPLAY MODE" type="select" options={['FULLSCREEN', 'WINDOWED', 'BORDERLESS']} />
                <SettingRow label="RESOLUTION" type="select" options={['1920x1080', '2560x1440', '3840x2160']} />
                <SettingRow label="V-SYNC" type="toggle" value={true} />
                <SettingRow label="FRAME RATE LIMIT" type="select" options={['60', '120', '144', 'UNCAPPED']} />
                <SettingRow label="MOTION BLUR" type="toggle" value={false} />
              </div>
            )}

            {activeTab === 'AUDIO' && (
              <div className="space-y-8">
                <SettingRow label="MASTER VOLUME" type="slider" value={80} />
                <SettingRow label="MUSIC VOLUME" type="slider" value={40} />
                <SettingRow label="SFX VOLUME" type="slider" value={100} />
                <SettingRow label="DIALOGUE VOLUME" type="slider" value={90} />
              </div>
            )}

            {activeTab === 'LANGUAGE' && (
              <div className="space-y-12 pb-20">
                <div className="space-y-6">
                  <SettingHeader label="TEXT DISPLAY" />
                  <SettingRow 
                    label="GAME LANGUAGE" 
                    type="select" 
                    options={['ENGLISH', 'TIẾNG VIỆT', 'JAPANESE', 'FRENCH', 'SPANISH', 'GERMAN']} 
                  />
                  <SettingRow 
                    label="UI ORIENTATION" 
                    type="select" 
                    options={['LEFT-TO-RIGHT', 'RIGHT-TO-LEFT']} 
                  />
                  <SettingRow 
                    label="FONT STYLE" 
                    type="select" 
                    options={['MODERN', 'HORROR', 'ACCESSIBLE']} 
                  />
                </div>

                <div className="space-y-6">
                  <SettingHeader label="SUBTITLES CONFIGURATION" />
                  <SettingRow label="SUBTITLES" type="toggle" value={true} />
                  <SettingRow 
                    label="SUBTITLE SIZE" 
                    type="select" 
                    options={['SMALL (80%)', 'STANDARD (100%)', 'LARGE (120%)']} 
                  />
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="h-20 border-t border-white/10 flex items-center px-12 justify-end space-x-4">
        <button className="px-8 py-2 border border-white/20 text-gray-400 font-bold text-sm hover:bg-white/5 transition-colors">
          RESET TO DEFAULT
        </button>
        <button className="px-8 py-2 bg-game-red text-black font-black text-sm hover:bg-game-red/90 transition-colors">
          APPLY CHANGES
        </button>
      </div>
    </motion.div>
  );
}

function SettingHeader({ label }: { label: string }) {
  return (
    <div className="flex items-center space-x-4 mb-4">
      <div className="w-1 h-4 bg-game-red" />
      <h4 className="text-sm font-black italic tracking-widest text-white">{label}</h4>
      <div className="flex-1 h-[1px] bg-white/5" />
    </div>
  );
}

function SettingRow({ label, type, value, options, description, min = 0, max = 100 }: any) {
  return (
    <div className="flex items-center justify-between group">
      <div className="space-y-1">
        <p className="font-bold tracking-widest text-sm text-gray-300 group-hover:text-white transition-colors">{label}</p>
        <p className="text-[10px] text-gray-600 font-mono uppercase">
          {description || `ADJUST THE ${label.toLowerCase()} FOR OPTIMAL EXPERIENCE`}
        </p>
      </div>
      
      <div className="w-64 flex justify-end">
        {type === 'slider' && (
          <div className="w-full flex items-center space-x-4">
            <div className="flex-1 h-1 bg-white/10 relative">
              <div 
                className="absolute inset-y-0 left-0 bg-game-red" 
                style={{ width: `${((value - min) / (max - min)) * 100}%` }} 
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-game-red rounded-full" 
                style={{ left: `${((value - min) / (max - min)) * 100}%` }} 
              />
            </div>
            <span className="font-mono text-xs w-8 text-right">{value}</span>
          </div>
        )}
        
        {type === 'toggle' && (
          <button className={cn(
            "w-12 h-6 rounded-full p-1 transition-colors relative",
            value ? "bg-game-red" : "bg-white/10"
          )}>
            <div className={cn(
              "w-4 h-4 bg-white rounded-full transition-transform",
              value ? "translate-x-6" : "translate-x-0"
            )} />
          </button>
        )}

        {type === 'select' && (
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-game-red tracking-widest">{options[0]}</span>
            <div className="flex space-x-1">
              {options.map((_: any, i: number) => (
                <div key={i} className={cn("w-1.5 h-1.5 rounded-full", i === 0 ? "bg-game-red" : "bg-white/10")} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
