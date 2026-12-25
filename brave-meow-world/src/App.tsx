import React, { useEffect, useState } from 'react';
import { ScreenOrientation } from '@capacitor/screen-orientation';
import { Capacitor } from '@capacitor/core';
import {
  CAT_ROSTER,
  createInitialFactoryGrid,
  FACTORY_COLS,
  FACTORY_ROWS,
  INITIAL_MEMOS,
  MACHINE_CATALOG,
  SUSHI_MENU,
} from './data/gameData';
import {
  BeltPlate,
  CatNeeds,
  CorporateMemo,
  DecorItem,
  Direction,
  FactoryItemKind,
  FactoryTile,
  MachineType,
  PlateQuality,
  SeatedCat,
  SushiDish,
  SushiId,
} from './types';
import { SushiFloor } from './components/SushiFloor';
import { FactoryGrid } from './components/FactoryGrid';
import { CookingMinigameModal } from './components/CookingMinigameModal';
import { CatCollectionPortrait, RollOutcome } from './components/CatCollectionPortrait';

const SAVE_KEY = 'brave_mew_world_save_v3';
const DISH_IDS: SushiId[] = ['salmon_nigiri', 'tamago', 'tuna_maki'];
const randomDish = (): SushiId => DISH_IDS[Math.floor(Math.random() * DISH_IDS.length)];

const DIR_DELTA: Record<Direction, [number, number]> = {
  0: [1, 0],
  1: [0, 1],
  2: [-1, 0],
  3: [0, -1],
};

interface SavedGame {
  fishChips: number;
  vouchers: number;
  purrQuota: number;
  unlockedCatIds: string[];
  ownedDecorIds: string[];
  equippedPaint: string;
  equippedPrint: string;
  equippedArch: string;
  placedFurnitureIds: string[];
  sanctuaryNeeds: CatNeeds;
  memos: CorporateMemo[];
  factoryGrid: FactoryTile[];
  totalFactoryProduced: number;
}

const loadSavedGame = (): Partial<SavedGame> => {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<SavedGame>;
  } catch {
    return {};
  }
};

export const App: React.FC = () => {
  const saved = loadSavedGame();

  const [mode, setMode] = useState<'landscape' | 'portrait'>('landscape');
  const [landscapeTab, setLandscapeTab] = useState<'shift' | 'factory'>('shift');

  const [fishChips, setFishChips] = useState<number>(saved.fishChips ?? 90);
  const [vouchers, setVouchers] = useState<number>(saved.vouchers ?? 2);
  const [purrQuota, setPurrQuota] = useState<number>(saved.purrQuota ?? 18);
  const [unlockedCatIds, setUnlockedCatIds] = useState<string[]>(
    saved.unlockedCatIds ?? ['mochi', 'ink', 'yuzu']
  );

  const [ownedDecorIds, setOwnedDecorIds] = useState<string[]>(
    saved.ownedDecorIds ?? ['paint_cream', 'print_none', 'arch_tatami', 'furn_box']
  );
  const [equippedPaint, setEquippedPaint] = useState<string>(saved.equippedPaint ?? 'paint_cream');
  const [equippedPrint, setEquippedPrint] = useState<string>(saved.equippedPrint ?? 'print_none');
  const [equippedArch, setEquippedArch] = useState<string>(saved.equippedArch ?? 'arch_tatami');
  const [placedFurnitureIds, setPlacedFurnitureIds] = useState<string[]>(
    saved.placedFurnitureIds ?? ['furn_box']
  );

  const [sanctuaryNeeds, setSanctuaryNeeds] = useState<CatNeeds>(
    saved.sanctuaryNeeds ?? { fed: 82, amused: 78, cozy: 86 }
  );

  const [memos, setMemos] = useState<CorporateMemo[]>(saved.memos ?? INITIAL_MEMOS);

  const [factoryGrid, setFactoryGrid] = useState<FactoryTile[]>(
    saved.factoryGrid && saved.factoryGrid.length === FACTORY_COLS * FACTORY_ROWS
      ? saved.factoryGrid
      : createInitialFactoryGrid()
  );
  const [selectedTool, setSelectedTool] = useState<MachineType | 'rotate' | 'remove'>('belt');
  const [totalFactoryProduced, setTotalFactoryProduced] = useState<number>(
    saved.totalFactoryProduced ?? 0
  );

  const [activeCookingDish, setActiveCookingDish] = useState<SushiDish | null>(null);
  const [seatedCats, setSeatedCats] = useState<SeatedCat[]>([
    { seatIndex: 0, catId: 'mochi', craving: 'salmon_nigiri', patience: 92, mood: 'waiting', moodTimer: 0 },
    { seatIndex: 1, catId: 'ink', craving: 'tuna_maki', patience: 85, mood: 'waiting', moodTimer: 0 },
    { seatIndex: 2, catId: 'yuzu', craving: 'tamago', patience: 88, mood: 'waiting', moodTimer: 0 },
  ]);
  const [plates, setPlates] = useState<BeltPlate[]>([]);

  // Persist save state to localStorage automatically
  useEffect(() => {
    try {
      const payload: SavedGame = {
        fishChips,
        vouchers,
        purrQuota,
        unlockedCatIds,
        ownedDecorIds,
        equippedPaint,
        equippedPrint,
        equippedArch,
        placedFurnitureIds,
        sanctuaryNeeds,
        memos,
        factoryGrid,
        totalFactoryProduced,
      };
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    fishChips,
    vouchers,
    purrQuota,
    unlockedCatIds,
    ownedDecorIds,
    equippedPaint,
    equippedPrint,
    equippedArch,
    placedFurnitureIds,
    sanctuaryNeeds,
    memos,
    factoryGrid,
    totalFactoryProduced,
  ]);

  // Native mobile orientation sync
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    ScreenOrientation.lock({
      orientation: mode === 'landscape' ? 'landscape' : 'portrait',
    }).catch(() => {});
  }, [mode]);

  // Passive buffs computed from unlocked cats & Sanctuary Happiness
  const unlockedCats = CAT_ROSTER.filter((c) => unlockedCatIds.includes(c.id));
  const sumBuff = (type: string) =>
    unlockedCats
      .filter((c) => c.buffType === type)
      .reduce((acc, c) => acc + c.buffValue, 0);

  const avgSanctuaryNeed =
    (sanctuaryNeeds.fed + sanctuaryNeeds.amused + sanctuaryNeeds.cozy) / 3;
  const sanctuaryTipBonus = avgSanctuaryNeed >= 70 ? 0.15 : 0;

  // Conveyor belt & cat patience loop (runs whenever in Landscape mode & not inside a minigame)
  useEffect(() => {
    if (mode !== 'landscape' || activeCookingDish) return;

    const patienceSlow = Math.min(0.45, sumBuff('patience_slow'));

    const tick = window.setInterval(() => {
      setPlates((prevPlates) => {
        const nextPlates: BeltPlate[] = [];
        for (const plate of prevPlates) {
          const nx = plate.x + 1.45;
          if (nx > 104) continue;

          const seatZones = [17, 50, 83];
          let consumed = false;

          setSeatedCats((prevCats) =>
            prevCats.map((cat, idx) => {
              if (
                !consumed &&
                Math.abs(nx - seatZones[idx]) < 3.4 &&
                cat.craving === plate.dishId &&
                cat.mood !== 'happy'
              ) {
                consumed = true;
                const qMult =
                  plate.quality === 'Perfect'
                    ? 2.0
                    : plate.quality === 'Good'
                      ? 1.4
                      : plate.quality === 'Fair'
                        ? 1.0
                        : 0.5;

                const dishBonus =
                  plate.dishId === 'salmon_nigiri'
                    ? sumBuff('salmon_bonus')
                    : plate.dishId === 'tamago'
                      ? sumBuff('tamago_bonus')
                      : sumBuff('tuna_bonus');

                const artisanBonus =
                  plate.quality === 'Perfect' || plate.quality === 'Good'
                    ? sumBuff('artisan_bonus')
                    : 0;

                const totalMult =
                  qMult *
                  (1 + sumBuff('all_chip_bonus') + dishBonus + artisanBonus + sanctuaryTipBonus);

                const earned = Math.max(1, Math.round(SUSHI_MENU[plate.dishId].basePrice * totalMult));
                setFishChips((c) => c + earned);

                const baseQuota =
                  plate.quality === 'Perfect'
                    ? 22
                    : plate.quality === 'Good'
                      ? 16
                      : plate.quality === 'Fair'
                        ? 10
                        : 4;
                const quotaGain = Math.round(baseQuota * (1 + sumBuff('quota_boost')));

                setPurrQuota((q) => {
                  const nq = q + quotaGain;
                  if (nq >= 100) {
                    setVouchers((v) => v + 1);
                    return nq - 100;
                  }
                  return nq;
                });

                setSanctuaryNeeds((n) => ({
                  ...n,
                  fed: Math.min(100, n.fed + 3),
                }));

                setMemos((ms) =>
                  ms.map((m) =>
                    m.id === 'memo_serve_4' ? { ...m, progress: m.progress + 1 } : m
                  )
                );

                // Rotate a random unlocked cat into this seat occasionally!
                const nextCatId =
                  Math.random() < 0.45 && unlockedCatIds.length > 0
                    ? unlockedCatIds[Math.floor(Math.random() * unlockedCatIds.length)]
                    : cat.catId;

                return {
                  ...cat,
                  catId: nextCatId,
                  craving: randomDish(),
                  patience: plate.quality === 'Bad' ? 35 : 100,
                  mood: plate.quality === 'Bad' ? 'angry' : 'happy',
                  moodTimer: 20,
                };
              }
              return cat;
            })
          );

          if (!consumed) {
            nextPlates.push({ ...plate, x: nx });
          }
        }
        return nextPlates;
      });

      setSeatedCats((prev) =>
        prev.map((cat) => {
          if (cat.moodTimer > 0) {
            const nt = cat.moodTimer - 1;
            return { ...cat, moodTimer: nt, mood: nt === 0 ? 'waiting' : cat.mood };
          }
          const nextPatience = Math.max(5, cat.patience - 0.42 * (1 - patienceSlow));
          return {
            ...cat,
            patience: nextPatience,
            mood:
              nextPatience < 22
                ? 'angry'
                : nextPatience < 46
                  ? 'frustrated'
                  : 'waiting',
          };
        })
      );
    }, 85);

    return () => window.clearInterval(tick);
  }, [mode, activeCookingDish, unlockedCatIds, sanctuaryTipBonus]);

  // Phase 3: Live Factorio-Lite Factory Simulation Loop (runs continuously in background!)
  useEffect(() => {
    if (activeCookingDish) return;

    const tickMs = Math.max(700, Math.round(1150 * (1 - Math.min(0.35, sumBuff('factory_speed')))));

    const id = window.setInterval(() => {
      const spawnedDishes: SushiId[] = [];
      let petterCount = 0;
      let laserCount = 0;

      setFactoryGrid((prevGrid) => {
        const next = prevGrid.map((t) => ({ ...t }));
        const getTile = (x: number, y: number) =>
          x >= 0 && x < FACTORY_COLS && y >= 0 && y < FACTORY_ROWS
            ? next[y * FACTORY_COLS + x]
            : null;

        const movedThisTick = new Set<number>();

        // 1. Sanctuary Automators & Output Chutes
        for (const tile of next) {
          if (tile.nappingCatId) continue;
          if (tile.machine === 'sanctuary_petter') petterCount++;
          if (tile.machine === 'sanctuary_laser') laserCount++;
          if (tile.machine === 'chute' && tile.holding) {
            if (
              tile.holding === 'salmon_nigiri' ||
              tile.holding === 'tamago' ||
              tile.holding === 'tuna_maki'
            ) {
              spawnedDishes.push(tile.holding);
            }
            tile.holding = null;
          }
        }

        // 2. Prep Bots transform raw ingredients into finished sushi & push forward
        for (let idx = 0; idx < next.length; idx++) {
          const tile = next[idx];
          if (!tile.machine || tile.nappingCatId || movedThisTick.has(idx)) continue;

          if (
            tile.machine === 'bot_slicer' ||
            tile.machine === 'bot_press' ||
            tile.machine === 'bot_roller'
          ) {
            if (tile.holding === 'raw_salmon' && tile.machine === 'bot_slicer') {
              tile.holding = 'salmon_nigiri';
              movedThisTick.add(idx);
              continue;
            }
            if (tile.holding === 'raw_egg' && tile.machine === 'bot_press') {
              tile.holding = 'tamago';
              movedThisTick.add(idx);
              continue;
            }
            if (tile.holding === 'raw_tuna' && tile.machine === 'bot_roller') {
              tile.holding = 'tuna_maki';
              movedThisTick.add(idx);
              continue;
            }
          }

          // Move finished dish or belt item along direction arrow
          if (
            tile.holding &&
            (tile.machine === 'belt' ||
              ((tile.machine === 'bot_slicer' ||
                tile.machine === 'bot_press' ||
                tile.machine === 'bot_roller') &&
                !tile.holding.startsWith('raw_')))
          ) {
            const [dx, dy] = DIR_DELTA[tile.dir];
            const target = getTile(tile.x + dx, tile.y + dy);
            if (target && target.machine && !target.holding && !target.nappingCatId) {
              const targetIdx = target.y * FACTORY_COLS + target.x;
              const canAccept =
                target.machine === 'belt' ||
                (target.machine === 'chute' && !tile.holding.startsWith('raw_')) ||
                (target.machine === 'bot_slicer' && tile.holding === 'raw_salmon') ||
                (target.machine === 'bot_press' && tile.holding === 'raw_egg') ||
                (target.machine === 'bot_roller' && tile.holding === 'raw_tuna');

              if (canAccept) {
                target.holding = tile.holding;
                tile.holding = null;
                movedThisTick.add(targetIdx);
              }
            }
          }
        }

        // 3. Dispensers spawn raw ingredients onto adjacent target tile every 2 ticks
        for (const tile of next) {
          if (!tile.machine || tile.nappingCatId) continue;
          if (
            tile.machine === 'dispenser_salmon' ||
            tile.machine === 'dispenser_egg' ||
            tile.machine === 'dispenser_tuna'
          ) {
            tile.progress = (tile.progress + 1) % 2;
            if (tile.progress === 0) {
              const [dx, dy] = DIR_DELTA[tile.dir];
              const target = getTile(tile.x + dx, tile.y + dy);
              const rawItem: FactoryItemKind =
                tile.machine === 'dispenser_salmon'
                  ? 'raw_salmon'
                  : tile.machine === 'dispenser_egg'
                    ? 'raw_egg'
                    : 'raw_tuna';
              if (target && target.machine && !target.holding && !target.nappingCatId) {
                if (
                  target.machine === 'belt' ||
                  (target.machine === 'bot_slicer' && rawItem === 'raw_salmon') ||
                  (target.machine === 'bot_press' && rawItem === 'raw_egg') ||
                  (target.machine === 'bot_roller' && rawItem === 'raw_tuna')
                ) {
                  target.holding = rawItem;
                }
              }
            }
          }
        }

        // 4. Comedic Cat-Machine Interaction: Occasionally a cat naps on a warm machine or belt!
        const currentNappers = next.filter((t) => t.nappingCatId).length;
        if (currentNappers < 1 && Math.random() < 0.06 && unlockedCatIds.length > 0) {
          const candidates = next.filter(
            (t) => t.machine && t.machine !== 'chute' && !t.nappingCatId
          );
          if (candidates.length > 0) {
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            pick.nappingCatId =
              unlockedCatIds[Math.floor(Math.random() * unlockedCatIds.length)];
          }
        }

        return next;
      });

      // Push Factory-produced plates onto the live Kaiten Sushi Belt!
      if (spawnedDishes.length > 0) {
        setTotalFactoryProduced((n) => n + spawnedDishes.length);
        setPlates((prev) => {
          if (prev.length > 14) return prev;
          return [
            ...prev,
            ...spawnedDishes.map((dishId, i) => ({
              uid: `fac-${Date.now()}-${i}`,
              dishId,
              quality: 'Fair' as PlateQuality,
              x: i * 5,
              automated: true,
            })),
          ];
        });
        setMemos((ms) =>
          ms.map((m) =>
            m.id === 'memo_factory_nap'
              ? { ...m, progress: m.progress + spawnedDishes.length }
              : m
          )
        );
      }

      // Sanctuary Needs Decay & Topping-Up from Placed Toys + Factory Sanctuary Automators
      setSanctuaryNeeds((prev) => {
        const hasHousePetter = placedFurnitureIds.includes('furn_autopetter');
        const hasHouseLaser = placedFurnitureIds.includes('furn_laser');
        const hasHouseServer = placedFurnitureIds.includes('furn_server');
        const hasPenthouse = equippedArch === 'arch_penthouse';

        const cozyBoost =
          petterCount * 1.1 +
          (hasHousePetter ? 0.6 : 0) +
          (hasHouseServer ? 0.6 : 0) +
          (hasPenthouse ? 0.5 : 0);
        const amusedBoost =
          laserCount * 1.2 +
          (hasHouseLaser ? 0.7 : 0) +
          (placedFurnitureIds.includes('furn_tower') ? 0.4 : 0);
        const fedBoost = petterCount * 0.5 + (placedFurnitureIds.includes('furn_cushion') ? 0.3 : 0);

        return {
          fed: Math.max(15, Math.min(100, prev.fed - 0.35 + fedBoost)),
          amused: Math.max(15, Math.min(100, prev.amused - 0.4 + amusedBoost)),
          cozy: Math.max(15, Math.min(100, prev.cozy - 0.32 + cozyBoost)),
        };
      });
    }, tickMs);

    return () => window.clearInterval(id);
  }, [activeCookingDish, unlockedCatIds, placedFurnitureIds, equippedArch]);

  const handleFactoryTileClick = (x: number, y: number) => {
    const idx = y * FACTORY_COLS + x;
    const tile = factoryGrid[idx];
    if (!tile) return;

    if (selectedTool === 'rotate') {
      if (!tile.machine) return;
      setFactoryGrid((prev) =>
        prev.map((t, i) => (i === idx ? { ...t, dir: ((t.dir + 1) % 4) as Direction } : t))
      );
      return;
    }

    if (selectedTool === 'remove') {
      if (!tile.machine) return;
      const def = MACHINE_CATALOG.find((m) => m.type === tile.machine);
      const refund = def ? Math.floor(def.cost * 0.5) : 0;
      setFishChips((c) => c + refund);
      setFactoryGrid((prev) =>
        prev.map((t, i) =>
          i === idx ? { ...t, machine: null, holding: null, progress: 0, nappingCatId: null } : t
        )
      );
      return;
    }

    // If tapping a tile that already has the SAME machine selected, rotate it for ergonomic UX!
    if (tile.machine === selectedTool) {
      setFactoryGrid((prev) =>
        prev.map((t, i) => (i === idx ? { ...t, dir: ((t.dir + 1) % 4) as Direction } : t))
      );
      return;
    }

    const def = MACHINE_CATALOG.find((m) => m.type === selectedTool);
    if (!def || fishChips < def.cost) return;

    setFishChips((c) => c - def.cost);
    setFactoryGrid((prev) =>
      prev.map((t, i) =>
        i === idx
          ? { ...t, machine: selectedTool, dir: 0, holding: null, progress: 0 }
          : t
      )
    );
  };

  const handleWakeNappingCat = (x: number, y: number) => {
    const idx = y * FACTORY_COLS + x;
    setFactoryGrid((prev) =>
      prev.map((t, i) => (i === idx ? { ...t, nappingCatId: null } : t))
    );
    setFishChips((c) => c + 3);
    setSanctuaryNeeds((n) => ({ ...n, cozy: Math.min(100, n.cozy + 6) }));
    setMemos((ms) =>
      ms.map((m) =>
        m.id === 'memo_factory_nap' ? { ...m, progress: m.progress + 1 } : m
      )
    );
  };

  const handleCookingComplete = (quality: PlateQuality) => {
    if (!activeCookingDish) return;
    setPlates((prev) => [
      ...prev,
      {
        uid: `plate-${Date.now()}`,
        dishId: activeCookingDish.id,
        quality,
        x: 2,
      },
    ]);
    if (quality === 'Good' || quality === 'Perfect') {
      setMemos((ms) =>
        ms.map((m) => (m.id === 'memo_artisan_2' ? { ...m, progress: m.progress + 1 } : m))
      );
    }
    setActiveCookingDish(null);
  };

  const handleRollCat = (): RollOutcome | null => {
    if (vouchers < 1) return null;
    setVouchers((v) => v - 1);

    // Weighted Grade Roll: 50% C, 32% A, 18% S
    const r = Math.random();
    const targetGrade = r < 0.18 ? 'S' : r < 0.5 ? 'A' : 'C';
    const gradePool = CAT_ROSTER.filter((c) => c.grade === targetGrade);
    const picked = gradePool[Math.floor(Math.random() * gradePool.length)] ?? CAT_ROSTER[0];

    const isDuplicate = unlockedCatIds.includes(picked.id);
    if (isDuplicate) {
      setFishChips((c) => c + picked.dupChips);
    } else {
      setUnlockedCatIds((prev) => [...prev, picked.id]);
    }
    return {
      catId: picked.id,
      isDuplicate,
      bonusChips: isDuplicate ? picked.dupChips : 0,
    };
  };

  const handleBuyOrEquipDecor = (item: DecorItem) => {
    const owned = ownedDecorIds.includes(item.id);
    if (!owned) {
      if (fishChips < item.cost) return;
      setFishChips((c) => c - item.cost);
      setOwnedDecorIds((prev) => [...prev, item.id]);
    }

    if (item.category === 'furniture') {
      setPlacedFurnitureIds((prev) =>
        prev.includes(item.id)
          ? prev.length > 1
            ? prev.filter((id) => id !== item.id)
            : prev
          : [...prev, item.id]
      );
    } else if (item.category === 'paint') {
      setEquippedPaint(item.id);
    } else if (item.category === 'print') {
      setEquippedPrint(item.id);
    } else if (item.category === 'architecture') {
      setEquippedArch(item.id);
    }
  };

  const handleClaimMemo = (memoId: string) => {
    setMemos((prev) =>
      prev.map((m) => {
        if (m.id === memoId && !m.claimed && m.progress >= m.goal) {
          setVouchers((v) => v + m.rewardVouchers);
          setFishChips((c) => c + m.rewardChips);
          return { ...m, claimed: true };
        }
        return m;
      })
    );
  };

  const handleResetMemos = () => {
    setMemos(INITIAL_MEMOS.map((m) => ({ ...m, progress: 0, claimed: false })));
  };

  const handleCareSanctuary = (need: keyof CatNeeds) => {
    setSanctuaryNeeds((prev) => ({
      ...prev,
      [need]: Math.min(100, prev[need] + 14),
    }));
  };

  const activeBotCount = factoryGrid.filter(
    (t) => t.machine && t.machine.startsWith('bot_')
  ).length;
  const nappingCount = factoryGrid.filter((t) => t.nappingCatId).length;

  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#2B2420] p-2 sm:p-4">
      <div
        className={`flex flex-col overflow-hidden rounded-[26px] border-[4px] border-ink bg-cream shadow-2xl transition-all duration-300 ${
          mode === 'landscape'
            ? 'h-[475px] w-full max-w-[800px]'
            : 'h-[690px] w-full max-w-[400px]'
        }`}
      >
        {/* Top Global HUD */}
        <div className="flex items-center justify-between border-b-[3px] border-ink bg-mustard px-3 py-2">
          <div className="flex items-center gap-2">
            <h1 className="font-display text-xs font-black tracking-tight text-ink sm:text-sm">
              BRAVE MEW WORLD
            </h1>
            {mode === 'landscape' && (
              <div className="flex gap-1">
                <button
                  onClick={() => setLandscapeTab('shift')}
                  className={`rounded-lg border-2 border-ink px-2 py-0.5 font-display text-[11px] font-extrabold ${
                    landscapeTab === 'shift' ? 'bg-salmon text-ink' : 'bg-white text-ink/75'
                  }`}
                >
                  🍣 Sushi Shift
                </button>
                <button
                  onClick={() => setLandscapeTab('factory')}
                  className={`rounded-lg border-2 border-ink px-2 py-0.5 font-display text-[11px] font-extrabold ${
                    landscapeTab === 'factory' ? 'bg-mint text-ink' : 'bg-white text-ink/75'
                  }`}
                >
                  ⚙️ Factory Grid {nappingCount > 0 ? '😴' : ''}
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="rounded-lg border-2 border-ink bg-cream px-2 py-0.5 font-mono text-xs font-bold">
              🐟 {fishChips}
            </span>
            <span className="rounded-lg border-2 border-ink bg-cream px-2 py-0.5 font-mono text-xs font-bold">
              🎟️ {vouchers}
            </span>
            <button
              onClick={() => setMode(mode === 'landscape' ? 'portrait' : 'landscape')}
              className="rounded-lg border-2 border-ink bg-white px-2.5 py-0.5 font-display text-xs font-extrabold text-ink shadow-[0_2px_0_#4A3728] active:translate-y-0.5 active:shadow-none"
            >
              {mode === 'landscape' ? '📱 Portrait Hub' : '🍣 Landscape'}
            </button>
          </div>
        </div>

        {/* Main Screen */}
        <div className="flex-1 overflow-hidden">
          {mode === 'landscape' ? (
            landscapeTab === 'shift' ? (
              <SushiFloor
                seatedCats={seatedCats}
                plates={plates}
                purrQuota={purrQuota}
                factoryRateCount={activeBotCount}
                nappingAlertCount={nappingCount}
                onOpenFactory={() => setLandscapeTab('factory')}
                onStartCooking={setActiveCookingDish}
              />
            ) : (
              <FactoryGrid
                grid={factoryGrid}
                fishChips={fishChips}
                selectedTool={selectedTool}
                onSelectTool={setSelectedTool}
                onTileClick={handleFactoryTileClick}
                onWakeCat={handleWakeNappingCat}
                totalProduced={totalFactoryProduced}
                onOpenShift={() => setLandscapeTab('shift')}
              />
            )
          ) : (
            <CatCollectionPortrait
              unlockedCatIds={unlockedCatIds}
              fishChips={fishChips}
              vouchers={vouchers}
              ownedDecorIds={ownedDecorIds}
              equippedPaint={equippedPaint}
              equippedPrint={equippedPrint}
              equippedArch={equippedArch}
              placedFurnitureIds={placedFurnitureIds}
              sanctuaryNeeds={sanctuaryNeeds}
              memos={memos}
              onRollCat={handleRollCat}
              onBuyOrEquipDecor={handleBuyOrEquipDecor}
              onClaimMemo={handleClaimMemo}
              onResetMemos={handleResetMemos}
              onCareSanctuary={handleCareSanctuary}
            />
          )}
        </div>
      </div>

      {activeCookingDish && (
        <CookingMinigameModal
          dish={activeCookingDish}
          onComplete={handleCookingComplete}
          onCancel={() => setActiveCookingDish(null)}
        />
      )}
    </div>
  );
};
