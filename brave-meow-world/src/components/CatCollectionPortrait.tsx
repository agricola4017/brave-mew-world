import React, { useEffect, useState } from 'react';
import { CAT_ROSTER, DECOR_CATALOG, SUSHI_MENU } from '../data/gameData';
import { CatNeeds, CorporateMemo, DecorCategory, DecorItem } from '../types';
import { NekoSprite, SushiPlateSprite } from './NekoSprite';
import { PixelCatPfp } from './PixelCatPfp';

export interface RollOutcome {
  catId: string;
  isDuplicate: boolean;
  bonusChips: number;
}

interface CatCollectionPortraitProps {
  unlockedCatIds: string[];
  fishChips: number;
  vouchers: number;
  ownedDecorIds: string[];
  equippedPaint: string;
  equippedPrint: string;
  equippedArch: string;
  placedFurnitureIds: string[];
  sanctuaryNeeds: CatNeeds;
  memos: CorporateMemo[];
  onRollCat: () => RollOutcome | null;
  onBuyOrEquipDecor: (item: DecorItem) => void;
  onClaimMemo: (memoId: string) => void;
  onResetMemos: () => void;
  onCareSanctuary: (need: keyof CatNeeds) => void;
}

export const CatCollectionPortrait: React.FC<CatCollectionPortraitProps> = ({
  unlockedCatIds,
  fishChips,
  vouchers,
  ownedDecorIds,
  equippedPaint,
  equippedPrint,
  equippedArch,
  placedFurnitureIds,
  sanctuaryNeeds,
  memos,
  onRollCat,
  onBuyOrEquipDecor,
  onClaimMemo,
  onResetMemos,
  onCareSanctuary,
}) => {
  const [subTab, setSubTab] = useState<'cats' | 'house' | 'gacha' | 'memos'>('cats');
  const [decorFilter, setDecorFilter] = useState<DecorCategory>('furniture');
  const [rolling, setRolling] = useState(false);
  const [lastOutcome, setLastOutcome] = useState<RollOutcome | null>(null);

  // Roaming positions & activities for unlocked cats in the animated Sanctuary
  const [catPositions, setCatPositions] = useState<
    Record<string, { x: number; y: number; emote: string }>
  >({});

  useEffect(() => {
    const init: Record<string, { x: number; y: number; emote: string }> = {};
    unlockedCatIds.forEach((cid, i) => {
      init[cid] = {
        x: 8 + ((i * 21) % 76),
        y: 10 + ((i * 13) % 34),
        emote: i % 2 === 0 ? '♥' : '✨',
      };
    });
    setCatPositions(init);
  }, [unlockedCatIds]);

  useEffect(() => {
    if (subTab !== 'house') return;
    const id = window.setInterval(() => {
      const emotes = ['♥', 'zZz', '✨', '🐟', '🎵'];
      if (placedFurnitureIds.includes('furn_laser')) emotes.push('🔴');
      if (placedFurnitureIds.includes('furn_autopetter')) emotes.push('🫳');
      if (placedFurnitureIds.includes('furn_server')) emotes.push('♨️');

      setCatPositions((prev) => {
        const next = { ...prev };
        unlockedCatIds.forEach((cid) => {
          next[cid] = {
            x: 6 + Math.floor(Math.random() * 76),
            y: 8 + Math.floor(Math.random() * 34),
            emote: emotes[Math.floor(Math.random() * emotes.length)],
          };
        });
        return next;
      });
    }, 2200);
    return () => window.clearInterval(id);
  }, [subTab, unlockedCatIds, placedFurnitureIds]);

  const wallPaint =
    DECOR_CATALOG.find((d) => d.id === equippedPaint)?.previewColor ?? '#FAF3E6';

  const floorBg =
    equippedArch === 'arch_hardwood'
      ? '#C89B6E'
      : equippedArch === 'arch_penthouse'
        ? '#8D6E63'
        : '#E4D5B7';

  const handlePullLever = () => {
    if (vouchers < 1 || rolling) return;
    const result = onRollCat();
    if (!result) return;
    setRolling(true);
    setLastOutcome(null);
    window.setTimeout(() => {
      setRolling(false);
      setLastOutcome(result);
    }, 1150);
  };

  const rolledCat = lastOutcome
    ? CAT_ROSTER.find((c) => c.id === lastOutcome.catId)
    : null;

  return (
    <div className="flex h-full flex-col bg-cream">
      {/* 4-Tab Portrait Sub-Navigation */}
      <div className="grid grid-cols-4 gap-1 border-b-[3px] border-ink bg-[#EFE6D5] p-1.5">
        {[
          { id: 'cats', label: '🐾 Roster' },
          { id: 'house', label: '🏠 House' },
          { id: 'gacha', label: '🎰 Capsule' },
          { id: 'memos', label: '📋 Memos' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSubTab(tab.id as typeof subTab)}
            className={`rounded-xl border-2 border-ink py-1.5 font-display text-[11px] font-extrabold ${
              subTab === tab.id ? 'bg-mustard text-ink' : 'bg-white text-ink/75'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-3">
        {/* TAB 1: 12-CAT ROSTER */}
        {subTab === 'cats' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-xl border-2 border-ink bg-[#EFE6D5] px-3 py-2">
              <span className="font-mono text-xs font-extrabold text-ink">
                CITIZEN DOSSIERS: {unlockedCatIds.length} / {CAT_ROSTER.length}
              </span>
              <button
                onClick={() => setSubTab('gacha')}
                className="rounded-lg border-2 border-ink bg-salmon px-2 py-0.5 font-mono text-[10px] font-extrabold"
              >
                🎰 ROLL ({vouchers} 🎟️)
              </button>
            </div>

            {CAT_ROSTER.map((cat) => {
              const unlocked = unlockedCatIds.includes(cat.id);
              const gradeBg =
                cat.grade === 'S'
                  ? 'bg-[#FCE39D]'
                  : cat.grade === 'A'
                    ? 'bg-mint'
                    : 'bg-cream';
              return (
                <div
                  key={cat.id}
                  className={`flex items-center gap-2.5 rounded-2xl border-2 border-ink p-2.5 ${
                    unlocked ? 'bg-white' : 'bg-[#E7DFD2] opacity-70'
                  }`}
                >
                  <PixelCatPfp cat={cat} size={48} locked={!unlocked} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <p className="truncate font-display text-xs font-extrabold text-ink">
                        {unlocked ? cat.name : '??? (Classified)'}
                      </p>
                      <span
                        className={`shrink-0 rounded border border-ink px-1.5 py-0.5 font-mono text-[9px] font-black ${gradeBg}`}
                      >
                        GRADE {cat.grade} • {cat.rarityLabel.toUpperCase()}
                      </span>
                    </div>
                    <p className="font-mono text-[10px] text-ink/70">{cat.title}</p>
                    {unlocked && (
                      <>
                        <div className="mt-1 flex items-center gap-1.5 rounded-md bg-cream px-1.5 py-0.5">
                          <SushiPlateSprite dishId={cat.favoriteDish} size={18} />
                          <span className="truncate font-mono text-[9px] font-bold text-ink">
                            {cat.trait}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-[10px] italic text-ink/80">
                          "{cat.quote}"
                        </p>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: ANIMATED MULTI-CAT SANCTUARY & INTERIOR DECORATOR */}
        {subTab === 'house' && (
          <div className="space-y-3">
            {/* Live Sanctuary Room */}
            <div
              className="relative h-52 overflow-hidden rounded-2xl border-[3px] border-ink transition-colors"
              style={{
                backgroundColor: wallPaint,
                backgroundImage:
                  equippedPrint === 'print_stripes'
                    ? 'repeating-linear-gradient(90deg, transparent 0 14px, rgba(74,55,40,0.07) 14px 18px)'
                    : equippedPrint === 'print_paw'
                      ? 'radial-gradient(rgba(74,55,40,0.12) 2px, transparent 2px)'
                      : undefined,
                backgroundSize: equippedPrint === 'print_paw' ? '18px 18px' : undefined,
              }}
            >
              {/* Penthouse Skyline Window */}
              {equippedArch === 'arch_penthouse' && (
                <div className="absolute left-1/2 top-2 h-14 w-44 -translate-x-1/2 rounded-lg border-2 border-ink bg-[#2B3A4A] p-1">
                  <div className="flex h-full items-end justify-around">
                    <div className="h-6 w-4 bg-[#FCE39D]/70" />
                    <div className="h-10 w-5 bg-[#FCE39D]/50" />
                    <div className="h-8 w-6 bg-[#FCE39D]/80" />
                    <div className="h-11 w-4 bg-[#FCE39D]/60" />
                  </div>
                </div>
              )}

              {/* Propaganda Wall Posters */}
              {equippedPrint === 'print_posters' && (
                <div className="absolute left-3 top-8 rounded border-2 border-ink bg-salmon px-1.5 py-0.5 font-mono text-[8px] font-black text-ink">
                  OBEY THE LOAF
                </div>
              )}

              {/* Skylight Sunbeam */}
              {(equippedArch === 'arch_skylight' || equippedArch === 'arch_penthouse') && (
                <div className="pointer-events-none absolute right-6 top-0 h-full w-20 -skew-x-12 bg-[#FFF3B0]/50" />
              )}

              {/* Top Room Header */}
              <div className="relative z-10 flex items-center justify-between p-2">
                <span className="rounded border border-ink bg-white/90 px-1.5 py-0.5 font-mono text-[9px] font-bold">
                  SANCTUARY ({unlockedCatIds.length} CATS)
                </span>
                <span className="rounded border border-ink bg-white/90 px-1.5 py-0.5 font-mono text-[9px] font-bold">
                  {placedFurnitureIds.length} TOYS PLACED
                </span>
              </div>

              {/* Floor */}
              <div
                className="absolute bottom-0 left-0 right-0 h-20 border-t-[2.5px] border-ink"
                style={{ backgroundColor: floorBg }}
              />

              {/* Placed Furniture / Toys */}
              <div className="absolute bottom-2 left-2 right-2 z-10 flex flex-wrap justify-between gap-1 pointer-events-none">
                {placedFurnitureIds.map((fid) => {
                  const f = DECOR_CATALOG.find((d) => d.id === fid);
                  if (!f) return null;
                  return (
                    <span
                      key={fid}
                      className="rounded-lg border-2 border-ink bg-white/95 px-1.5 py-0.5 font-mono text-[9px] font-extrabold shadow-sm"
                    >
                      {f.icon} {f.name.split(' ')[0]}
                    </span>
                  );
                })}
              </div>

              {/* Laser Dot if Laser Turret is placed */}
              {placedFurnitureIds.includes('furn_laser') && (
                <span className="cctv-blink absolute bottom-11 left-1/2 z-20 h-2.5 w-2.5 rounded-full bg-red-600 shadow-[0_0_6px_red]" />
              )}

              {/* All Unlocked Cats Roaming Together */}
              {unlockedCatIds.map((cid, idx) => {
                const cat = CAT_ROSTER.find((c) => c.id === cid);
                if (!cat) return null;
                const pos = catPositions[cid] ?? { x: 12 + idx * 14, y: 18, emote: '♥' };
                return (
                  <div
                    key={cid}
                    onClick={() => onCareSanctuary('cozy')}
                    className="absolute z-20 flex cursor-pointer flex-col items-center transition-all duration-1000"
                    style={{ left: `${pos.x}%`, bottom: `${pos.y}px` }}
                    title={`Tap to pet ${cat.name}!`}
                  >
                    <span className="-mb-1.5 rounded-full border border-ink bg-white px-1 font-mono text-[9px] font-black">
                      {pos.emote}
                    </span>
                    <NekoSprite cat={cat} mood="happy" size={48} className="cat-bob" />
                  </div>
                );
              })}
            </div>

            {/* 3 Sanctuary Needs Bars (Fed, Amused, Cozy) + Quick Care */}
            <div className="rounded-2xl border-2 border-ink bg-white p-2.5">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="font-display text-xs font-extrabold text-ink">
                  😻 Sanctuary Welfare Needs
                </span>
                <span className="font-mono text-[9px] font-bold text-ink/70">
                  High needs = +15% Belt Tips!
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { key: 'fed', label: '🍣 Fed', btn: 'Treats' },
                    { key: 'amused', label: '🧶 Amused', btn: 'Play' },
                    { key: 'cozy', label: '💤 Cozy', btn: 'Brush' },
                  ] as const
                ).map((n) => (
                  <div key={n.key} className="rounded-xl border border-ink bg-cream p-1.5">
                    <div className="flex items-center justify-between font-mono text-[9px] font-bold">
                      <span>{n.label}</span>
                      <span>{Math.round(sanctuaryNeeds[n.key])}%</span>
                    </div>
                    <div className="my-1 h-2 w-full overflow-hidden rounded-full border border-ink bg-white">
                      <div
                        className="h-full bg-mint transition-all"
                        style={{ width: `${sanctuaryNeeds[n.key]}%` }}
                      />
                    </div>
                    <button
                      onClick={() => onCareSanctuary(n.key)}
                      className="w-full rounded border border-ink bg-white py-0.5 font-mono text-[9px] font-extrabold active:bg-mustard"
                    >
                      + {n.btn}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Interior Decorator Category Tabs */}
            <div className="grid grid-cols-4 gap-1">
              {(
                [
                  { id: 'furniture', label: '📦 Toys' },
                  { id: 'paint', label: '🎨 Paint' },
                  { id: 'print', label: '🖼️ Prints' },
                  { id: 'architecture', label: '🏛️ Floor' },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setDecorFilter(cat.id)}
                  className={`rounded-lg border-2 border-ink py-1 font-mono text-[10px] font-extrabold ${
                    decorFilter === cat.id ? 'bg-mustard' : 'bg-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Filtered Catalog Items */}
            <div className="space-y-2">
              {DECOR_CATALOG.filter((d) => d.category === decorFilter).map((item) => {
                const owned = ownedDecorIds.includes(item.id);
                const equipped =
                  item.category === 'furniture'
                    ? placedFurnitureIds.includes(item.id)
                    : item.category === 'paint'
                      ? equippedPaint === item.id
                      : item.category === 'print'
                        ? equippedPrint === item.id
                        : equippedArch === item.id;

                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-xl border-2 border-ink bg-white p-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink text-base"
                        style={{ backgroundColor: item.previewColor }}
                      >
                        {item.icon}
                      </span>
                      <div>
                        <p className="font-display text-xs font-extrabold text-ink">
                          {item.name}
                        </p>
                        <p className="text-[10px] leading-tight text-ink/75">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <button
                      disabled={!owned && fishChips < item.cost}
                      onClick={() => onBuyOrEquipDecor(item)}
                      className={`shrink-0 rounded-lg border-2 border-ink px-2.5 py-1 font-mono text-[10px] font-extrabold ${
                        equipped
                          ? 'bg-mint text-ink'
                          : owned
                            ? 'bg-cream text-ink'
                            : 'bg-mustard text-ink disabled:opacity-40'
                      }`}
                    >
                      {item.category === 'furniture'
                        ? equipped
                          ? 'PLACED ✓'
                          : owned
                            ? 'PLACE'
                            : `🐟 ${item.cost}`
                        : equipped
                          ? 'ACTIVE ✓'
                          : owned
                            ? 'APPLY'
                            : `🐟 ${item.cost}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: HR CAPSULE DISPENSER */}
        {subTab === 'gacha' && (
          <div className="space-y-3">
            <div className="rounded-2xl border-[3px] border-ink bg-white p-4 text-center">
              <div className="text-4xl">🎰</div>
              <h3 className="mt-1 font-display text-base font-black text-ink">
                HR Feline Capsule Dispenser
              </h3>
              <p className="mt-1 font-mono text-[11px] text-ink/75">
                Recruit Citizens (C), Officers (A), and Politburo Elites (S)!
                <br />
                Duplicates grant Severance Chips: <strong>C +35 | A +65 | S +120 🐟</strong>
              </p>

              <button
                disabled={vouchers < 1 || rolling}
                onClick={handlePullLever}
                className="mt-3 rounded-xl border-[3px] border-ink bg-salmon px-5 py-2.5 font-display text-xs font-black text-ink shadow-[0_3px_0_#4A3728] active:translate-y-0.5 active:shadow-none disabled:opacity-40"
              >
                {rolling ? 'DISPENSING CAPSULE...' : `PULL LEVER (1 🎟️ — HAVE ${vouchers})`}
              </button>

              {rolling && (
                <div className="mt-4 flex flex-col items-center">
                  <div className="h-16 w-16 animate-bounce rounded-full border-[3px] border-ink bg-gradient-to-b from-salmon via-ink to-white" />
                  <p className="mt-2 font-mono text-[11px] font-bold">
                    WOBBLING CAPSULE...
                  </p>
                </div>
              )}

              {!rolling && rolledCat && lastOutcome && (
                <div
                  className={`mt-4 rounded-2xl border-[3px] border-ink p-3 ${
                    rolledCat.grade === 'S'
                      ? 'bg-[#FCE39D]'
                      : rolledCat.grade === 'A'
                        ? 'bg-mint'
                        : 'bg-cream'
                  }`}
                >
                  <p className="font-mono text-[10px] font-black uppercase text-ink">
                    {lastOutcome.isDuplicate
                      ? `♻️ DUPLICATE GRADE ${rolledCat.grade} → +${lastOutcome.bonusChips} 🐟 SEVERANCE!`
                      : `✨ NEW GRADE ${rolledCat.grade} ${rolledCat.rarityLabel.toUpperCase()} RECRUITED! ✨`}
                  </p>
                  <div className="my-2 flex items-center justify-center gap-3">
                    <NekoSprite cat={rolledCat} mood="happy" size={72} />
                    <PixelCatPfp cat={rolledCat} size={48} />
                  </div>
                  <p className="font-display text-sm font-black text-ink">{rolledCat.name}</p>
                  <p className="font-mono text-[10px] font-bold text-ink/75">{rolledCat.title}</p>
                  <p className="mt-1 rounded bg-white/70 px-2 py-0.5 font-mono text-[10px] font-bold">
                    Buff: {rolledCat.trait}
                  </p>
                  <p className="mt-1 text-[11px] italic text-ink">"{rolledCat.quote}"</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: DAILY CORPORATE MEMOS */}
        {subTab === 'memos' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between rounded-xl border-2 border-ink bg-[#EFE6D5] px-3 py-2">
              <div>
                <p className="font-display text-xs font-extrabold text-ink">
                  📋 Daily Corporate Memos
                </p>
                <p className="font-mono text-[10px] text-ink/70">
                  Zero login penalties. Just fun bite-sized goals!
                </p>
              </div>
              {memos.every((m) => m.claimed) && (
                <button
                  onClick={onResetMemos}
                  className="rounded-lg border-2 border-ink bg-mustard px-2 py-1 font-mono text-[10px] font-extrabold"
                >
                  🔄 NEW SHIFT MEMOS
                </button>
              )}
            </div>

            {memos.map((memo) => {
              const pct = Math.min(100, Math.round((memo.progress / memo.goal) * 100));
              const ready = memo.progress >= memo.goal && !memo.claimed;
              return (
                <div
                  key={memo.id}
                  className="rounded-2xl border-2 border-ink bg-white p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-xs font-extrabold text-ink">
                        {memo.title}
                      </p>
                      <p className="text-[10px] text-ink/70">{memo.subtitle}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-black text-ink">
                      {Math.min(memo.progress, memo.goal)}/{memo.goal}
                    </span>
                  </div>

                  <div className="my-2 h-2 w-full overflow-hidden rounded-full border border-ink bg-cream">
                    <div className="h-full bg-mint transition-all" style={{ width: `${pct}%` }} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-ink">
                      Reward: +{memo.rewardVouchers} 🎟️ & +{memo.rewardChips} 🐟
                    </span>
                    <button
                      disabled={!ready}
                      onClick={() => onClaimMemo(memo.id)}
                      className={`rounded-lg border-2 border-ink px-3 py-1 font-mono text-[11px] font-extrabold ${
                        memo.claimed
                          ? 'bg-cream text-ink/50'
                          : ready
                            ? 'bg-mint text-ink shadow-[0_2px_0_#4A3728]'
                            : 'bg-white text-ink/40'
                      }`}
                    >
                      {memo.claimed ? 'CLAIMED ✓' : ready ? 'CLAIM REWARD!' : 'IN PROGRESS'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
