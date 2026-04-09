import { motion, AnimatePresence } from 'motion/react';
import { useState, useMemo } from 'react';
import { 
  X, 
  Package, 
  Shield, 
  Activity, 
  Zap, 
  Trash2, 
  Eye, 
  Combine, 
  RotateCw, 
  ChevronRight,
  Crosshair,
  Briefcase,
  Volume2,
  Wind,
  Wrench,
  User
} from 'lucide-react';
import { InventoryItem, ItemCategory, EquipmentSlot } from '../types';
import { cn } from '../lib/utils';

interface InventoryProps {
  onClose: () => void;
}

const MOCK_ITEMS: (InventoryItem | null)[] = Array(60).fill(null);
MOCK_ITEMS[0] = { id: '1', name: 'HK416', category: 'WEAPON', description: 'Standard issue assault rifle. Reliable and versatile.', weight: 3.5, icon: '🔫', quantity: 1, maxStack: 1, rarity: 'RARE', durability: 85, maxDurability: 100, slotType: 'PRIMARY' };
MOCK_ITEMS[1] = { id: '2', name: '5.56mm Ammo', category: 'AMMO', description: 'Standard rifle ammunition.', weight: 0.1, icon: '📦', quantity: 30, maxStack: 90, rarity: 'COMMON' };
MOCK_ITEMS[2] = { id: '3', name: 'Medkit', category: 'MEDICAL', description: 'Advanced trauma kit for severe injuries.', weight: 1.2, icon: '🩹', quantity: 1, maxStack: 3, rarity: 'UNCOMMON' };
MOCK_ITEMS[4] = { id: '7', name: 'Tactical Helmet', category: 'APPAREL', description: 'Level IIIA ballistic protection.', weight: 1.5, icon: '🪖', quantity: 1, maxStack: 1, rarity: 'UNCOMMON', durability: 100, maxDurability: 100, slotType: 'HEAD' };
MOCK_ITEMS[5] = { id: '8', name: 'Plate Carrier', category: 'APPAREL', description: 'Heavy duty body armor.', weight: 8.0, icon: '🦺', quantity: 1, maxStack: 1, rarity: 'RARE', durability: 60, maxDurability: 100, slotType: 'TORSO' };

export default function Inventory({ onClose }: InventoryProps) {
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<ItemCategory | 'ALL'>('ALL');
  
  const categories: { id: ItemCategory | 'ALL'; label: string }[] = [
    { id: 'ALL', label: 'ALL' },
    { id: 'WEAPON', label: 'WEAPONS' },
    { id: 'APPAREL', label: 'APPAREL' },
    { id: 'MEDICAL', label: 'MEDICAL' },
    { id: 'MATERIAL', label: 'MATERIALS' },
    { id: 'KEY', label: 'KEY' },
  ];

  const selectedItem = selectedSlot !== null ? MOCK_ITEMS[selectedSlot] : null;

  const currentWeight = useMemo(() => {
    return MOCK_ITEMS.reduce((acc, item) => acc + (item ? item.weight * item.quantity : 0), 0);
  }, []);

  const weightLimit = 50.0;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-8"
    >
      <div className="w-full max-w-[1600px] h-full flex flex-col space-y-6">
        {/* Header */}
        <div className="flex justify-between items-end border-b border-white/10 pb-6">
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-game-red flex items-center justify-center">
              <User size={32} className="text-black" />
            </div>
            <div>
              <h2 className="text-4xl font-black italic tracking-tighter">CHARACTER LOADOUT</h2>
              <p className="text-[10px] font-mono text-gray-500 tracking-[0.3em]">OPERATOR_ID: AB-2722 // STATUS: ACTIVE</p>
            </div>
          </div>

          <div className="flex space-x-12 items-end">
            {/* Stats Summary */}
            <div className="flex space-x-8 border-r border-white/10 pr-12">
              <StatSummary icon={Shield} label="ARMOR" value="145" color="text-game-cyan" />
              <StatSummary icon={Wind} label="SPEED" value="94%" color="text-game-yellow" />
              <StatSummary icon={Volume2} label="NOISE" value="LOW" color="text-game-green" />
            </div>

            <div className="text-right">
              <p className="text-[10px] font-mono text-gray-500 mb-1">TOTAL LOAD</p>
              <div className="flex items-center space-x-3">
                <div className="w-48 h-2 bg-white/5 border border-white/10 p-0.5">
                  <div 
                    className={cn(
                      "h-full transition-all duration-500",
                      currentWeight > weightLimit * 0.8 ? "bg-game-red" : "bg-game-cyan"
                    )}
                    style={{ width: `${(currentWeight / weightLimit) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-mono font-bold">
                  {currentWeight.toFixed(1)} <span className="text-gray-500">/ {weightLimit.toFixed(1)} KG</span>
                </span>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-game-red hover:text-black transition-all group"
            >
              <X size={24} className="group-hover:rotate-90 transition-transform" />
            </button>
          </div>
        </div>

        <div className="flex-1 flex space-x-8 overflow-hidden">
          {/* Left: Loadout & Paperdoll */}
          <div className="flex-1 bg-white/[0.02] border border-white/10 p-8 flex flex-col relative overflow-y-auto custom-scrollbar">
            <div className="absolute top-4 left-4">
              <h3 className="text-[10px] font-black tracking-[0.3em] text-gray-500 italic">OPERATOR_LOADOUT</h3>
            </div>

            {/* Character Paperdoll Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-full h-full max-w-md bg-[url('https://picsum.photos/seed/soldier/800/1200')] bg-contain bg-no-repeat bg-center mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
            </div>

            <div className="relative z-10 flex-1 flex flex-col justify-between">
              {/* Top/Middle Section: Apparel around Paperdoll */}
              <div className="flex-1 flex items-center justify-between px-12">
                {/* Left Apparel */}
                <div className="space-y-6">
                  <EquipmentSlotUI label="HEAD" icon="🪖" item={MOCK_ITEMS[4]} />
                  <EquipmentSlotUI label="TORSO" icon="🦺" item={MOCK_ITEMS[5]} />
                  <EquipmentSlotUI label="HANDS" icon="🧤" />
                  <EquipmentSlotUI label="LEGS" icon="👖" />
                </div>

                {/* Right Accessories */}
                <div className="space-y-6">
                  <EquipmentSlotUI label="BACKPACK" icon="🎒" />
                  <EquipmentSlotUI label="FLASHLIGHT" icon="🔦" />
                  <EquipmentSlotUI label="RADIO" icon="📻" />
                  <div className="w-16 h-16 border border-dashed border-white/5 flex items-center justify-center opacity-20">
                    <span className="text-[8px] font-mono">EMPTY</span>
                  </div>
                </div>
              </div>

              {/* Bottom Section: Weapons */}
              <div className="pt-8 border-t border-white/5">
                <div className="flex justify-center items-end space-x-8">
                  <WeaponSlotUI label="PRIMARY" icon="🔫" item={MOCK_ITEMS[0]} large />
                  <div className="flex space-x-4">
                    <WeaponSlotUI label="SECONDARY" icon="🔫" />
                    <WeaponSlotUI label="MELEE" icon="🔪" />
                    <WeaponSlotUI label="THROW" icon="💣" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Storage & Analysis */}
          <div className="w-[550px] flex flex-col space-y-6">
            {/* Inventory Grid */}
            <div className="flex flex-col space-y-4 bg-white/[0.02] border border-white/10 p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-[10px] font-black tracking-[0.3em] text-gray-500 italic">STORAGE_GRID</h3>
                <div className="flex space-x-1">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={cn(
                        "px-3 py-1 text-[8px] font-black tracking-widest transition-all italic border border-white/5",
                        activeCategory === cat.id 
                          ? "bg-game-red text-black border-game-red" 
                          : "bg-white/5 text-gray-500 hover:text-white hover:bg-white/10"
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-8 gap-2">
                {MOCK_ITEMS.slice(0, 48).map((item, idx) => {
                  const isFiltered = activeCategory !== 'ALL' && item?.category !== activeCategory;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedSlot(idx)}
                      className={cn(
                        "aspect-square border transition-all relative group flex items-center justify-center",
                        selectedSlot === idx 
                          ? "border-game-red bg-game-red/10" 
                          : "border-white/5 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]",
                        isFiltered && "opacity-20 grayscale"
                      )}
                    >
                      {item && (
                        <>
                          <div className="text-xl">{item.icon}</div>
                          {item.quantity > 1 && (
                            <span className="absolute bottom-1 right-1 text-[8px] font-mono font-bold text-white">
                              {item.quantity}
                            </span>
                          )}
                          {item.durability !== undefined && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black/50">
                              <div 
                                className={cn(
                                  "h-full",
                                  item.durability > 50 ? "bg-game-green" : item.durability > 20 ? "bg-game-yellow" : "bg-game-red"
                                )}
                                style={{ width: `${item.durability}%` }}
                              />
                            </div>
                          )}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Item Analysis Panel */}
            <div className="flex-1 bg-white/[0.02] border border-white/10 p-6 flex flex-col">
              <div className="flex items-center space-x-2 border-b border-white/10 pb-4 mb-6">
                <div className="w-1 h-3 bg-game-red" />
                <h3 className="text-[10px] font-black tracking-[0.3em] text-gray-500 italic uppercase">Item_Analysis</h3>
              </div>

              <AnimatePresence mode="wait">
                {selectedItem ? (
                  <motion.div
                    key={selectedItem.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex-1 flex flex-col space-y-6"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className={cn(
                          "text-[8px] font-black tracking-[0.3em]",
                          selectedItem.rarity === 'COMMON' && "text-gray-500",
                          selectedItem.rarity === 'UNCOMMON' && "text-game-green",
                          selectedItem.rarity === 'RARE' && "text-game-cyan",
                          selectedItem.rarity === 'EPIC' && "text-purple-500",
                          selectedItem.rarity === 'LEGENDARY' && "text-game-yellow"
                        )}>
                          {selectedItem.rarity} // {selectedItem.category}
                        </p>
                        <h4 className="text-2xl font-black italic tracking-tighter">{selectedItem.name}</h4>
                      </div>
                      <div className="text-4xl">{selectedItem.icon}</div>
                    </div>

                    {selectedItem.durability !== undefined && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-[8px] font-mono text-gray-500">
                          <span>CONDITION</span>
                          <span>{selectedItem.durability}%</span>
                        </div>
                        <div className="h-1 bg-white/10">
                          <div 
                            className={cn(
                              "h-full",
                              selectedItem.durability > 50 ? "bg-game-green" : selectedItem.durability > 20 ? "bg-game-yellow" : "bg-game-red"
                            )}
                            style={{ width: `${selectedItem.durability}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <p className="text-xs text-gray-400 leading-relaxed font-medium flex-1">
                      {selectedItem.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      <ActionButton icon={ChevronRight} label="EQUIP" primary />
                      <ActionButton icon={Wrench} label="REPAIR" />
                      <ActionButton icon={Combine} label="COMBINE" />
                      <ActionButton icon={Trash2} label="DISCARD" danger />
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center opacity-20">
                    <Package size={48} className="mb-4" />
                    <p className="text-[10px] font-black tracking-widest italic">SELECT ITEM FOR ANALYSIS</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatSummary({ icon: Icon, label, value, color }: any) {
  return (
    <div className="flex items-center space-x-3">
      <div className={cn("w-8 h-8 bg-white/5 flex items-center justify-center border border-white/10", color)}>
        <Icon size={16} />
      </div>
      <div>
        <p className="text-[8px] font-mono text-gray-600">{label}</p>
        <p className="text-sm font-black italic tracking-tighter">{value}</p>
      </div>
    </div>
  );
}

function EquipmentSlotUI({ label, icon, item }: { label: string, icon: string, item?: InventoryItem | null }) {
  return (
    <div className="flex items-center space-x-4 group">
      <div className={cn(
        "w-16 h-16 border transition-all flex items-center justify-center relative",
        item ? "border-game-cyan bg-game-cyan/5" : "border-white/5 bg-white/[0.02] group-hover:border-white/20"
      )}>
        <span className="text-2xl opacity-20">{icon}</span>
        {item && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">{item.icon}</span>
            {item.durability !== undefined && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/50">
                <div 
                  className={cn(
                    "h-full",
                    item.durability > 50 ? "bg-game-green" : item.durability > 20 ? "bg-game-yellow" : "bg-game-red"
                  )}
                  style={{ width: `${item.durability}%` }}
                />
              </div>
            )}
          </div>
        )}
      </div>
      <div>
        <p className="text-[8px] font-mono text-gray-600 tracking-widest">{label}</p>
        <p className="text-xs font-black italic tracking-tighter text-white">
          {item ? item.name : 'EMPTY'}
        </p>
      </div>
    </div>
  );
}

function WeaponSlotUI({ label, icon, item, large }: { label: string, icon: string, item?: InventoryItem | null, large?: boolean }) {
  return (
    <div className="flex flex-col items-center space-y-2 group">
      <div className={cn(
        "border transition-all flex items-center justify-center relative",
        large ? "w-64 h-24" : "w-32 h-20",
        item ? "border-game-red bg-game-red/5" : "border-white/5 bg-white/[0.02] group-hover:border-white/20"
      )}>
        <span className="text-3xl opacity-10">{icon}</span>
        {item && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl mb-1">{item.icon}</span>
            {item.durability !== undefined && (
              <div className="w-3/4 h-1 bg-black/50">
                <div 
                  className={cn(
                    "h-full",
                    item.durability > 50 ? "bg-game-green" : item.durability > 20 ? "bg-game-yellow" : "bg-game-red"
                  )}
                  style={{ width: `${item.durability}%` }}
                />
              </div>
            )}
          </div>
        )}
      </div>
      <div className="text-center">
        <p className="text-[8px] font-mono text-gray-600 tracking-[0.3em]">{label}</p>
        <p className="text-xs font-black italic tracking-tighter text-white">
          {item ? item.name : 'UNARMED'}
        </p>
      </div>
    </div>
  );
}

function ActionButton({ icon: Icon, label, primary, danger }: any) {
  return (
    <button className={cn(
      "flex items-center justify-between px-4 py-3 transition-all group border",
      primary 
        ? "bg-game-red border-game-red text-black hover:bg-white hover:border-white" 
        : danger
          ? "bg-transparent border-white/10 text-game-red hover:bg-game-red hover:text-black hover:border-game-red"
          : "bg-white/5 border-white/10 text-white hover:bg-white/10"
    )}>
      <span className="text-[8px] font-black tracking-[0.2em] italic">{label}</span>
      <Icon size={12} className={cn("transition-transform group-hover:translate-x-1", danger && "group-hover:scale-110")} />
    </button>
  );
}
