import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Check,
  Home,
  Lock,
  Sparkles,
  Star,
  Unlock,
} from 'lucide-react';
import { CatDef } from '../types';
import { PixelCatPfp } from './PixelCatPfp';

export type HouseId = 'house_1' | 'house_2' | 'house_3';
export type CatLocation = 'box' | HouseId;

export interface CatHouse {
  id: HouseId;
  name: string;
  subtitle: string;
  themeColor: string;
  accentColor: string;
  capacity: number; // 4 to 6 cats
  unlockCost: number; // Fish-Chips
  unlocked: boolean;
}

/** Maps catId -> 'box' (PC Storage Box) or a HouseId ('house_1' | 'house_2' | 'house_3') */
export type CatHouseMap = Record<string, CatLocation>;

export const DEFAULT_CAT_HOUSES: CatHouse[] = [
  {
    id: 'house_1',
    name: 'Sector 9 Porch',
    subtitle: 'Cozy cardboard & sun-warmed concrete',
    themeColor: '#EFE6D5',
    accentColor: '#C48F5A',
    capacity: 4,
    unlockCost: 0,
    unlocked: true,
  },
  {
    id: 'house_2',
    name: 'Sunbeam Loft',
    subtitle: 'Skylight rafters & velvet scratching posts',
    themeColor: '#DDF0E4',
    accentColor: '#4B8F6B',
    capacity: 5,
    unlockCost: 250,
    unlocked: false,
  },
  {
    id: 'house_3',
    name: 'Executive Penthouse',
    subtitle: 'Politburo gold trim & heated marble floors',
    themeColor: '#FCE9B8',
    accentColor: '#D49A2A',
    capacity: 6,
    unlockCost: 600,
    unlocked: false,
  },
];

export interface HouseBoxManagerProps {
  /** All unlocked CatDef objects owned by the player */
  unlockedCats: CatDef[];
  /** Ordered list of the 3 Cat Houses */
  houses: CatHouse[];
  /** Map of catId -> 'box' | HouseId (missing keys default to 'box') */
  catHouseMap: CatHouseMap;
  /** Currently active home house shown in the Sanctuary */
  activeHouseId: HouseId;
  /** Player's current Fish-Chips balance */
  fishChips: number;
  /** Move a cat to 'box' or a specific HouseId */
  onMoveCat: (catId: string, destination: CatLocation) => void;
  /** Unlock a locked house with Fish-Chips */
  onUnlockHouse: (houseId: HouseId) => void;
  /** Set which unlocked house is the active home house */
  onSetActiveHouse: (houseId: HouseId) => void;
  /** Reorder houses by swapping index with index + direction (-1 or +1) */
  onReorderHouses: (fromIndex: number, toIndex: number) => void;
  /** Optional close handler if rendered inside a modal */
  onClose?: () => void;
}

export const HouseBoxManager: React.FC<HouseBoxManagerProps> = ({
  unlockedCats,
  houses,
  catHouseMap,
  activeHouseId,
  fishChips,
  onMoveCat,
  onUnlockHouse,
  onSetActiveHouse,
  onReorderHouses,
  onClose,
}) => {
  const [selectedHouseId, setSelectedHouseId] = useState<HouseId>(activeHouseId);
  const [boxFilter, setBoxFilter] = useState<'box' | 'all'>('box');
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const selectedHouse = useMemo(
    () => houses.find((h) => h.id === selectedHouseId) ?? houses[0],
    [houses, selectedHouseId],
  );

  const getLocation = (catId: string): CatLocation => catHouseMap[catId] ?? 'box';

  const houseOccupants = useMemo(() => {
    const map: Record<HouseId, CatDef[]> = {
      house_1: [],
      house_2: [],
      house_3: [],
    };
    for (const cat of unlockedCats) {
      const loc = getLocation(cat.id);
      if (loc !== 'box' && map[loc]) {
        map[loc].push(cat);
      }
    }
    return map;
  }, [unlockedCats, catHouseMap]);

  const boxCats = useMemo(
    () => unlockedCats.filter((cat) => getLocation(cat.id) === 'box'),
    [unlockedCats, catHouseMap],
  );

  const displayedGridCats = boxFilter === 'box' ? boxCats : unlockedCats;
  const currentOccupants = houseOccupants[selectedHouse.id] ?? [];
  const isSelectedFull = currentOccupants.length >= selectedHouse.capacity;

  const flashNote = (msg: string) => {
    setStatusNote(msg);
  };

  const handleQuickAssignToSelected = (cat: CatDef) => {
    const currentLoc = getLocation(cat.id);
    if (currentLoc === selectedHouse.id) {
      onMoveCat(cat.id, 'box');
      flashNote(`Moved ${cat.name} to Storage Box.`);
      return;
    }
    if (!selectedHouse.unlocked) {
      flashNote(`Unlock ${selectedHouse.name} first (${selectedHouse.unlockCost} Chips).`);
      return;
    }
    if (isSelectedFull) {
      flashNote(`${selectedHouse.name} is full (${selectedHouse.capacity}/${selectedHouse.capacity}).`);
      return;
    }
    onMoveCat(cat.id, selectedHouse.id);
    flashNote(`Assigned ${cat.name} to ${selectedHouse.name}!`);
  };

  return (
    <div className="w-full max-w-3xl mx-auto rounded-2xl border-[3px] border-[#4A3728] bg-[#FFF9F0] text-[#4A3728] shadow-[0_6px_0_#4A3728] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#F2CC8F] border-b-[3px] border-[#4A3728]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FFF9F0] border-2 border-[#4A3728] flex items-center justify-center">
            <Box className="w-4 h-4 text-[#4A3728]" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black tracking-tight uppercase">
              Felinocracy PC Box &amp; Housing
            </h2>
            <p className="text-[11px] font-semibold opacity-80">
              1-tap assign citizens between Storage Box &amp; Cat Houses
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-[#FFF9F0] border-2 border-[#4A3728] text-xs font-extrabold">
            🐟 {fishChips} Chips
          </span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="px-2.5 py-1 rounded-lg bg-[#E05A47] text-white border-2 border-[#4A3728] text-xs font-black hover:brightness-95"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* House Selector & Reorder Strip */}
      <div className="p-3 bg-[#EFE6D5] border-b-[2.5px] border-[#4A3728]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {houses.map((house, idx) => {
            const count = houseOccupants[house.id]?.length ?? 0;
            const isSelected = house.id === selectedHouse.id;
            const isActiveHome = house.id === activeHouseId;

            return (
              <div
                key={house.id}
                onClick={() => setSelectedHouseId(house.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedHouseId(house.id);
                }}
                className={`relative rounded-xl p-2.5 border-2 transition cursor-pointer select-none ${
                  isSelected
                    ? 'border-[#4A3728] shadow-[0_3px_0_#4A3728] -translate-y-0.5'
                    : 'border-[#4A3728]/50 opacity-85 hover:opacity-100'
                }`}
                style={{ backgroundColor: house.unlocked ? house.themeColor : '#DDD5C7' }}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-[10px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#FFF9F0] border border-[#4A3728]">
                    House {idx + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    {isActiveHome && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-black px-1.5 py-0.5 rounded bg-[#4B8F6B] text-white">
                        <Star className="w-2.5 h-2.5 fill-current" /> Home
                      </span>
                    )}
                    <button
                      type="button"
                      title="Move house left"
                      disabled={idx === 0}
                      onClick={(e) => {
                        e.stopPropagation();
                        onReorderHouses(idx, idx - 1);
                      }}
                      className="p-0.5 rounded bg-[#FFF9F0] border border-[#4A3728] disabled:opacity-30 hover:bg-[#F2CC8F]"
                    >
                      <ArrowLeft className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      title="Move house right"
                      disabled={idx === houses.length - 1}
                      onClick={(e) => {
                        e.stopPropagation();
                        onReorderHouses(idx, idx + 1);
                      }}
                      className="p-0.5 rounded bg-[#FFF9F0] border border-[#4A3728] disabled:opacity-30 hover:bg-[#F2CC8F]"
                    >
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div className="font-black text-xs sm:text-sm leading-tight flex items-center gap-1.5">
                  {house.unlocked ? (
                    <Home className="w-3.5 h-3.5 shrink-0" style={{ color: house.accentColor }} />
                  ) : (
                    <Lock className="w-3.5 h-3.5 shrink-0 text-[#4A3728]/70" />
                  )}
                  <span className="truncate">{house.name}</span>
                </div>

                <div className="mt-1.5 flex items-center justify-between text-[11px] font-bold">
                  {house.unlocked ? (
                    <>
                      <span>
                        {count} / {house.capacity} Cats
                      </span>
                      {!isActiveHome && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSetActiveHouse(house.id);
                            flashNote(`${house.name} is now your Active Home!`);
                          }}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-[#FFF9F0] border border-[#4A3728] hover:bg-[#F2CC8F] font-extrabold"
                        >
                          Set Home
                        </button>
                      )}
                    </>
                  ) : (
                    <button
                      type="button"
                      disabled={fishChips < house.unlockCost}
                      onClick={(e) => {
                        e.stopPropagation();
                        onUnlockHouse(house.id);
                        setSelectedHouseId(house.id);
                        flashNote(`Unlocked ${house.name}!`);
                      }}
                      className="w-full mt-0.5 py-1 px-2 rounded-lg border-2 border-[#4A3728] bg-[#F2CC8F] disabled:bg-[#C9C1B4] disabled:opacity-70 text-[11px] font-black flex items-center justify-center gap-1"
                    >
                      <Unlock className="w-3 h-3" /> Unlock ({house.unlockCost} 🐟)
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected House Slots */}
      <div className="p-3.5 border-b-[2.5px] border-[#4A3728]" style={{ backgroundColor: selectedHouse.themeColor }}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div>
            <h3 className="text-sm font-black flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" style={{ color: selectedHouse.accentColor }} />
              {selectedHouse.name}
              <span className="text-xs font-bold opacity-75">
                ({currentOccupants.length}/{selectedHouse.capacity})
              </span>
            </h3>
            <p className="text-[11px] font-semibold opacity-80">{selectedHouse.subtitle}</p>
          </div>
          {selectedHouse.unlocked && selectedHouse.id !== activeHouseId && (
            <button
              type="button"
              onClick={() => {
                onSetActiveHouse(selectedHouse.id);
                flashNote(`${selectedHouse.name} set as Active Home!`);
              }}
              className="px-2.5 py-1 rounded-lg bg-[#4B8F6B] text-white border-2 border-[#4A3728] text-xs font-black flex items-center gap-1 hover:brightness-95"
            >
              <Check className="w-3.5 h-3.5" /> Set Active Home
            </button>
          )}
        </div>

        {!selectedHouse.unlocked ? (
          <div className="rounded-xl border-2 border-dashed border-[#4A3728]/50 bg-[#FFF9F0]/70 p-4 text-center">
            <p className="text-xs font-bold mb-2">
              This property is sealed by the Felinocracy Housing Bureau.
            </p>
            <button
              type="button"
              disabled={fishChips < selectedHouse.unlockCost}
              onClick={() => {
                onUnlockHouse(selectedHouse.id);
                flashNote(`Unlocked ${selectedHouse.name}!`);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-[#F2CC8F] disabled:bg-[#DDD5C7] border-2 border-[#4A3728] text-xs font-black inline-flex items-center gap-1.5"
            >
              <Unlock className="w-3.5 h-3.5" /> Unlock for {selectedHouse.unlockCost} Fish-Chips
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {Array.from({ length: selectedHouse.capacity }).map((_, slotIdx) => {
              const cat = currentOccupants[slotIdx];
              if (!cat) {
                return (
                  <div
                    key={`empty-${slotIdx}`}
                    className="h-24 rounded-xl border-2 border-dashed border-[#4A3728]/35 bg-[#FFF9F0]/55 flex flex-col items-center justify-center text-[10px] font-bold text-[#4A3728]/50"
                  >
                    <span>Slot {slotIdx + 1}</span>
                    <span>Empty</span>
                  </div>
                );
              }
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onMoveCat(cat.id, 'box');
                    flashNote(`Returned ${cat.name} to Storage Box.`);
                  }}
                  title="Tap to send back to Storage Box"
                  className="h-24 rounded-xl border-2 border-[#4A3728] bg-[#FFF9F0] p-1.5 flex flex-col items-center justify-center gap-1 hover:bg-[#FCE9B8] transition group"
                >
                  <PixelCatPfp cat={cat} size={42} />
                  <span className="text-[10px] font-black truncate w-full text-center">
                    {cat.name}
                  </span>
                  <span className="text-[9px] font-bold text-[#E05A47] group-hover:underline">
                    → Box
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* PC Storage Box Grid */}
      <div className="p-3.5 bg-[#FFF9F0]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <h3 className="text-xs sm:text-sm font-black uppercase tracking-wide flex items-center gap-1.5">
              <Box className="w-4 h-4" /> PC Storage Box
            </h3>
            <div className="inline-flex rounded-lg border-2 border-[#4A3728] overflow-hidden text-[11px] font-black">
              <button
                type="button"
                onClick={() => setBoxFilter('box')}
                className={`px-2 py-0.5 ${
                  boxFilter === 'box' ? 'bg-[#4A3728] text-[#FFF9F0]' : 'bg-[#EFE6D5]'
                }`}
              >
                In Box ({boxCats.length})
              </button>
              <button
                type="button"
                onClick={() => setBoxFilter('all')}
                className={`px-2 py-0.5 ${
                  boxFilter === 'all' ? 'bg-[#4A3728] text-[#FFF9F0]' : 'bg-[#EFE6D5]'
                }`}
              >
                All Citizens ({unlockedCats.length})
              </button>
            </div>
          </div>

          {statusNote && (
            <span className="text-[11px] font-extrabold text-[#4B8F6B] bg-[#DDF0E4] px-2 py-0.5 rounded-full border border-[#4B8F6B]">
              {statusNote}
            </span>
          )}
        </div>

        {displayedGridCats.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-[#4A3728]/30 py-6 text-center text-xs font-bold text-[#4A3728]/60">
            {boxFilter === 'box'
              ? 'All unlocked citizens are currently housed!'
              : 'No citizens unlocked yet.'}
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2 max-h-64 overflow-y-auto pr-1">
            {displayedGridCats.map((cat) => {
              const loc = getLocation(cat.id);
              const houseIndex = houses.findIndex((h) => h.id === loc);
              const inSelected = loc === selectedHouse.id;

              return (
                <div
                  key={cat.id}
                  className={`rounded-xl border-2 p-1.5 flex flex-col items-center gap-1 transition ${
                    inSelected
                      ? 'border-[#4B8F6B] bg-[#DDF0E4]/60'
                      : 'border-[#4A3728] bg-[#EFE6D5]/60 hover:bg-[#FCE9B8]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleQuickAssignToSelected(cat)}
                    title={
                      inSelected
                        ? 'Tap to move to Storage Box'
                        : `Tap to assign to ${selectedHouse.name}`
                    }
                    className="flex flex-col items-center gap-1 w-full"
                  >
                    <PixelCatPfp cat={cat} size={44} />
                    <span className="text-[10px] font-black truncate w-full text-center">
                      {cat.name}
                    </span>
                  </button>

                  {/* 1-Tap Destination Pills */}
                  <div className="flex items-center justify-center gap-0.5 w-full pt-0.5 border-t border-[#4A3728]/20">
                    <button
                      type="button"
                      onClick={() => {
                        onMoveCat(cat.id, 'box');
                        flashNote(`Moved ${cat.name} to Storage Box.`);
                      }}
                      className={`px-1 py-0.5 rounded text-[9px] font-black border ${
                        loc === 'box'
                          ? 'bg-[#4A3728] text-[#FFF9F0] border-[#4A3728]'
                          : 'bg-[#FFF9F0] border-[#4A3728]/40 hover:bg-[#F2CC8F]'
                      }`}
                    >
                      Box
                    </button>
                    {houses.map((h, i) => {
                      const isHere = loc === h.id;
                      const full = (houseOccupants[h.id]?.length ?? 0) >= h.capacity;
                      return (
                        <button
                          key={h.id}
                          type="button"
                          disabled={!h.unlocked || (!isHere && full)}
                          onClick={() => {
                            onMoveCat(cat.id, h.id);
                            flashNote(`Moved ${cat.name} to ${h.name}!`);
                          }}
                          title={h.unlocked ? `Move to ${h.name}` : `${h.name} (Locked)`}
                          className={`px-1 py-0.5 rounded text-[9px] font-black border disabled:opacity-35 ${
                            isHere
                              ? 'bg-[#4B8F6B] text-white border-[#4A3728]'
                              : 'bg-[#FFF9F0] border-[#4A3728]/40 hover:bg-[#F2CC8F]'
                          }`}
                        >
                          H{i + 1}
                        </button>
                      );
                    })}
                  </div>
                  {houseIndex >= 0 && (
                    <span className="sr-only">In House {houseIndex + 1}</span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
