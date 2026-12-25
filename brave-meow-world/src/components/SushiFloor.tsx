import React from 'react';
import { CAT_ROSTER, SUSHI_MENU } from '../data/gameData';
import { BeltPlate, SeatedCat, SushiDish } from '../types';
import { NekoSprite, SushiPlateSprite } from './NekoSprite';

interface SushiFloorProps {
  seatedCats: SeatedCat[];
  plates: BeltPlate[];
  purrQuota: number;
  factoryRateCount: number;
  nappingAlertCount: number;
  onOpenFactory: () => void;
  onStartCooking: (dish: SushiDish) => void;
}

export const SushiFloor: React.FC<SushiFloorProps> = ({
  seatedCats,
  plates,
  purrQuota,
  factoryRateCount,
  nappingAlertCount,
  onOpenFactory,
  onStartCooking,
}) => {
  return (
    <div className="flex h-full flex-col justify-between bg-cream">
      {/* Dystopian Wall Header */}
      <div className="relative flex items-center justify-between border-b-[3px] border-ink bg-[#EFE6D5] px-4 py-2">
        <div className="flex items-center gap-3">
          <div className="rounded-md border-2 border-ink bg-white px-2.5 py-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
              MINISTRY OF PURR // SECTOR 9
            </p>
            <p className="font-display text-xs font-extrabold text-alertred">
              BIG WHISKER IS WATCHING — QUOTA: {Math.min(100, Math.round(purrQuota))}%
            </p>
          </div>
        </div>

        {/* Tiny CCTV Camera */}
        <div className="flex items-center gap-2 rounded-full border-2 border-ink bg-white px-2.5 py-1">
          <span className="cctv-blink h-2.5 w-2.5 rounded-full bg-alertred" />
          <span className="font-mono text-[10px] font-bold text-ink">CAM-04 LIVE</span>
        </div>
      </div>

      {/* Cat Counter */}
      <div className="grid flex-1 grid-cols-3 items-end gap-2 px-4 pt-2">
        {seatedCats.map((seat) => {
          const cat = CAT_ROSTER.find((c) => c.id === seat.catId) ?? CAT_ROSTER[0];
          const cravingDish = SUSHI_MENU[seat.craving];
          return (
            <div key={seat.seatIndex} className="relative flex flex-col items-center">
              {/* Craving speech bubble */}
              <div className="mb-1 flex items-center gap-1.5 rounded-xl border-2 border-ink bg-white px-2.5 py-1 shadow-sm">
                <SushiPlateSprite dishId={cravingDish.id} size={28} />
                <div className="w-12">
                  <div className="h-2 w-full overflow-hidden rounded-full border border-ink bg-[#EFE6D5]">
                    <div
                      className={`h-full transition-all ${
                        seat.patience > 38 ? 'bg-mint' : 'bg-alertred'
                      }`}
                      style={{ width: `${seat.patience}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Reaction Emote Badge */}
              {seat.mood !== 'waiting' && (
                <span className="absolute right-4 top-7 z-10 rounded-full border border-ink bg-white px-1.5 py-0.5 font-mono text-[10px] font-black">
                  {seat.mood === 'happy' ? '♥ YUM!' : seat.mood === 'angry' ? '💢 HISS!' : '💧 ...'}
                </span>
              )}

              <NekoSprite
                cat={cat}
                mood={seat.mood}
                size={82}
                className={seat.mood === 'happy' ? 'cat-bob' : ''}
              />
              <span className="mt-[-6px] rounded-full border border-ink bg-cream px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
                {cat.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Conveyor Belt (Kaiten Sushi) */}
      <div className="relative my-1.5 border-y-[3px] border-ink bg-[#D9D2C5]">
        <div className="caution-stripe h-2 w-full opacity-80" />
        <div className="conveyor-track relative h-14 w-full overflow-hidden">
          {plates.map((plate) => (
            <div
              key={plate.uid}
              className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink px-2 py-1 transition-transform ${
                plate.quality === 'Perfect'
                  ? 'bg-[#FCE39D] shadow-[0_0_8px_rgba(252,227,157,0.9)]'
                  : plate.quality === 'Good'
                    ? 'bg-mint'
                    : plate.quality === 'Bad'
                      ? 'bg-[#C9C1B6]'
                      : 'bg-[#FFFDF9]'
              }`}
              style={{ left: `${plate.x}%` }}
              title={`${plate.quality} ${SUSHI_MENU[plate.dishId].name}${plate.automated ? ' (Factory)' : ''}`}
            >
              <SushiPlateSprite dishId={plate.dishId} quality={plate.quality} size={34} />
              {plate.automated && (
                <span className="absolute -bottom-1 -right-1 rounded-full border border-ink bg-mustard px-1 font-mono text-[8px] font-black">
                  ⚙️
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="caution-stripe h-2 w-full opacity-80" />
      </div>

      {/* Kitchen & Factory Automation Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t-[3px] border-ink bg-[#F3E9D8] px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {Object.values(SUSHI_MENU).map((dish) => (
            <button
              key={dish.id}
              onClick={() => onStartCooking(dish)}
              className="flex items-center gap-1.5 rounded-xl border-2 border-ink bg-white px-2.5 py-1.5 font-display text-xs font-bold text-ink shadow-[0_3px_0_#4A3728] active:translate-y-0.5 active:shadow-none"
            >
              <SushiPlateSprite dishId={dish.id} size={24} />
              <span>Cook {dish.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Jump to Live Factory Grid */}
        <button
          onClick={onOpenFactory}
          className={`rounded-xl border-2 border-ink px-3 py-1.5 font-mono text-xs font-bold shadow-[0_3px_0_#4A3728] active:translate-y-0.5 active:shadow-none ${
            nappingAlertCount > 0 ? 'bg-salmon text-ink' : 'bg-mint text-ink'
          }`}
        >
          {nappingAlertCount > 0
            ? `😴 ${nappingAlertCount} CAT NAPPING ON MACHINE!`
            : `⚙️ FACTORY (${factoryRateCount} BOTS ACTIVE)`}
        </button>
      </div>
    </div>
  );
};
