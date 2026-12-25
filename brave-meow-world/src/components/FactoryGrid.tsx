import React from 'react';
import { CAT_ROSTER, FACTORY_COLS, FACTORY_ROWS, MACHINE_CATALOG } from '../data/gameData';
import { Direction, FactoryItemKind, FactoryTile, MachineType } from '../types';
import { NekoSprite, SushiPlateSprite } from './NekoSprite';

interface FactoryGridProps {
  grid: FactoryTile[];
  fishChips: number;
  selectedTool: MachineType | 'rotate' | 'remove';
  onSelectTool: (tool: MachineType | 'rotate' | 'remove') => void;
  onTileClick: (x: number, y: number) => void;
  onWakeCat: (x: number, y: number) => void;
  totalProduced: number;
  onOpenShift: () => void;
}

const DIR_ARROW: Record<Direction, string> = {
  0: '→',
  1: '↓',
  2: '←',
  3: '↑',
};

const renderHoldingItem = (item: FactoryItemKind | null) => {
  if (!item) return null;
  if (item === 'raw_salmon') return <span className="text-xs" title="Raw Salmon">🐟</span>;
  if (item === 'raw_egg') return <span className="text-xs" title="Raw Egg">🥚</span>;
  if (item === 'raw_tuna') return <span className="text-xs" title="Raw Tuna">🥩</span>;
  return <SushiPlateSprite dishId={item} size={24} />;
};

export const FactoryGrid: React.FC<FactoryGridProps> = ({
  grid,
  fishChips,
  selectedTool,
  onSelectTool,
  onTileClick,
  onWakeCat,
  totalProduced,
  onOpenShift,
}) => {
  const activeToolDef = MACHINE_CATALOG.find((m) => m.type === selectedTool);

  return (
    <div className="flex h-full flex-col justify-between bg-[#EDE3D2]">
      {/* Top Sub-header */}
      <div className="flex items-center justify-between border-b-[3px] border-ink bg-[#E4D8C4] px-3 py-1.5">
        <div className="flex items-center gap-2">
          <span className="rounded-md border-2 border-ink bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
            ⚙️ SECTOR-9 AUTOMATION GRID ({FACTORY_COLS}×{FACTORY_ROWS})
          </span>
          <span className="rounded-md border-2 border-ink bg-mint px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
            📤 SENT TO BELT: {totalProduced}
          </span>
        </div>
        <button
          onClick={onOpenShift}
          className="rounded-lg border-2 border-ink bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink shadow-[0_2px_0_#4A3728] active:translate-y-0.5 active:shadow-none"
        >
          ← WATCH BELT
        </button>
      </div>

      {/* Main Workspace: Grid + Right Palette */}
      <div className="flex flex-1 gap-2.5 overflow-hidden p-2.5">
        {/* 7x4 Interactive Grid */}
        <div className="flex flex-1 flex-col justify-center">
          <div
            className="grid gap-1.5 rounded-2xl border-[3px] border-ink bg-[#D7CCB8] p-2"
            style={{ gridTemplateColumns: `repeat(${FACTORY_COLS}, minmax(0, 1fr))` }}
          >
            {grid.map((tile) => {
              const def = tile.machine ? MACHINE_CATALOG.find((m) => m.type === tile.machine) : null;
              const napCat = tile.nappingCatId
                ? CAT_ROSTER.find((c) => c.id === tile.nappingCatId)
                : null;

              return (
                <button
                  key={`${tile.x}-${tile.y}`}
                  type="button"
                  onClick={() => {
                    if (napCat) {
                      onWakeCat(tile.x, tile.y);
                    } else {
                      onTileClick(tile.x, tile.y);
                    }
                  }}
                  className="relative flex h-14 flex-col items-center justify-center rounded-xl border-2 border-ink transition-transform active:scale-95"
                  style={{
                    backgroundColor: def ? def.color : '#FAF3E6',
                  }}
                  title={
                    napCat
                      ? `${napCat.name} is napping here! Tap to pet & wake (+3 🐟)`
                      : def
                        ? `${def.name} (Facing ${DIR_ARROW[tile.dir]}) — Tap with same tool or Rotate to turn`
                        : 'Empty Floor Tile — Tap to build'
                  }
                >
                  {/* Coordinate / Direction badge */}
                  {def && tile.machine !== 'chute' && tile.machine !== 'sanctuary_petter' && tile.machine !== 'sanctuary_laser' && (
                    <span className="absolute right-1 top-0.5 font-mono text-[10px] font-black text-ink/80">
                      {DIR_ARROW[tile.dir]}
                    </span>
                  )}

                  {def ? (
                    <>
                      <span className="text-base leading-none">{def.icon}</span>
                      <span className="mt-0.5 font-mono text-[8px] font-extrabold uppercase tracking-tighter text-ink">
                        {def.shortName}
                      </span>
                    </>
                  ) : (
                    <span className="font-mono text-[10px] text-ink/25">+</span>
                  )}

                  {/* Item currently moving / processing on tile */}
                  {tile.holding && !napCat && (
                    <div className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-ink bg-white px-1 py-0.5 shadow-sm">
                      {renderHoldingItem(tile.holding)}
                    </div>
                  )}

                  {/* Comedic Cat Napping on Machine! */}
                  {napCat && (
                    <div className=" absolute inset-0 z-10 flex flex-col items-center justify-center rounded-xl bg-[#FCE39D]/90">
                      <span className="animate-bounce rounded-full border border-ink bg-white px-1 font-mono text-[8px] font-black text-alertred">
                        zZz TAP!
                      </span>
                      <NekoSprite cat={napCat} mood="sleeping" size={36} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-center font-mono text-[10px] font-bold text-ink/80">
            {activeToolDef
              ? `🛠️ ${activeToolDef.name} (🐟 ${activeToolDef.cost}): ${activeToolDef.description} Tap placed tile to rotate!`
              : selectedTool === 'rotate'
                ? '🔄 ROTATE MODE: Tap any machine or belt to rotate its output arrow 90°.'
                : '🧹 DEMOLISH MODE: Tap any machine or belt to remove & refund 50% Fish-Chips.'}
          </p>
        </div>

        {/* Build Palette */}
        <div className="flex w-52 flex-col justify-between rounded-2xl border-[3px] border-ink bg-cream p-2">
          <div className="grid grid-cols-2 gap-1 overflow-y-auto pr-0.5">
            {MACHINE_CATALOG.map((m) => {
              const active = selectedTool === m.type;
              const affordable = fishChips >= m.cost;
              return (
                <button
                  key={m.type}
                  type="button"
                  onClick={() => onSelectTool(m.type)}
                  className={`flex flex-col items-start rounded-lg border-2 border-ink p-1.5 text-left transition-all ${
                    active ? 'bg-mustard ring-2 ring-ink' : 'bg-white'
                  } ${!affordable && !active ? 'opacity-60' : ''}`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="text-sm">{m.icon}</span>
                    <span className="font-mono text-[9px] font-extrabold text-ink">🐟{m.cost}</span>
                  </div>
                  <span className="mt-0.5 truncate font-display text-[10px] font-extrabold text-ink">
                    {m.shortName}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Utility Tools */}
          <div className="mt-1.5 grid grid-cols-2 gap-1 border-t-2 border-ink/20 pt-1.5">
            <button
              type="button"
              onClick={() => onSelectTool('rotate')}
              className={`rounded-lg border-2 border-ink py-1 font-mono text-[10px] font-extrabold ${
                selectedTool === 'rotate' ? 'bg-mustard' : 'bg-white'
              }`}
            >
              🔄 Rotate
            </button>
            <button
              type="button"
              onClick={() => onSelectTool('remove')}
              className={`rounded-lg border-2 border-ink py-1 font-mono text-[10px] font-extrabold ${
                selectedTool === 'remove' ? 'bg-salmon' : 'bg-white'
              }`}
            >
              🧹 Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
