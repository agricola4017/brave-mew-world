import React, { useEffect, useRef, useState } from 'react';
import { PlateQuality, SushiDish } from '../types';
import { SushiPlateSprite } from './NekoSprite';

interface CookingMinigameModalProps {
  dish: SushiDish;
  onComplete: (quality: PlateQuality) => void;
  onCancel: () => void;
}

export const CookingMinigameModal: React.FC<CookingMinigameModalProps> = ({
  dish,
  onComplete,
  onCancel,
}) => {
  const [slicedLines, setSlicedLines] = useState<boolean[]>([false, false, false]);
  const [isDragging, setIsDragging] = useState(false);
  const startTimeRef = useRef<number>(Date.now());

  const [holding, setHolding] = useState(false);
  const [charge, setCharge] = useState(0);
  const [released, setReleased] = useState(false);

  const [rollProgress, setRollProgress] = useState(0);
  const lastYRef = useRef<number | null>(null);

  useEffect(() => {
    if (dish.minigame !== 'press' || !holding || released) return;
    const id = window.setInterval(() => {
      setCharge((prev) => (prev >= 100 ? 100 : prev + 3.4));
    }, 28);
    return () => window.clearInterval(id);
  }, [dish.minigame, holding, released]);

  const handleSliceHit = (idx: number) => {
    setSlicedLines((prev) => {
      if (prev[idx]) return prev;
      const next = [...prev];
      next[idx] = true;
      if (next.every(Boolean)) {
        const elapsed = Date.now() - startTimeRef.current;
        const quality: PlateQuality =
          elapsed < 2200 ? 'Perfect' : elapsed < 4200 ? 'Good' : 'Fair';
        window.setTimeout(() => onComplete(quality), 220);
      }
      return next;
    });
  };

  const handlePressRelease = () => {
    if (!holding || released) return;
    setHolding(false);
    setReleased(true);
    const quality: PlateQuality =
      charge >= 68 && charge <= 82
        ? 'Perfect'
        : charge >= 52 && charge <= 93
          ? 'Good'
          : charge >= 30
            ? 'Fair'
            : 'Bad';
    window.setTimeout(() => onComplete(quality), 240);
  };

  const handleRollMove = (clientY: number) => {
    if (lastYRef.current === null) return;
    const dy = lastYRef.current - clientY;
    lastYRef.current = clientY;
    if (dy > 1) {
      setRollProgress((prev) => {
        const next = Math.min(100, prev + dy * 0.9);
        if (next >= 100 && prev < 100) {
          const elapsed = Date.now() - startTimeRef.current;
          const quality: PlateQuality =
            elapsed < 2800 ? 'Perfect' : elapsed < 4800 ? 'Good' : 'Fair';
          window.setTimeout(() => onComplete(quality), 220);
        }
        return next;
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2420]/75 p-3">
      <div className="w-full max-w-md rounded-2xl border-[3px] border-ink bg-cream p-4 shadow-xl">
        <div className="mb-3 flex items-center justify-between border-b-2 border-ink/20 pb-2">
          <div className="flex items-center gap-2">
            <SushiPlateSprite dishId={dish.id} size={40} />
            <div>
              <h3 className="font-display text-base font-bold text-ink">
                Artisan Overclock: {dish.name}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink/70">
                {dish.minigame === 'slice'
                  ? 'Swipe or tap all 3 cut lines fast!'
                  : dish.minigame === 'press'
                    ? 'Hold & release inside the gold/green sweet spot!'
                    : 'Drag upward on the bamboo mat to roll nori!'}
              </p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="rounded-lg border-2 border-ink bg-white px-2.5 py-1 text-xs font-bold text-ink active:scale-95"
          >
            ESC
          </button>
        </div>

        {dish.minigame === 'slice' && (
          <div
            className="relative flex h-44 w-full touch-none items-center justify-center rounded-xl border-2 border-ink bg-[#EFE4D2]"
            onPointerDown={() => setIsDragging(true)}
            onPointerUp={() => setIsDragging(false)}
            onPointerLeave={() => setIsDragging(false)}
          >
            <div
              className="relative flex h-24 w-64 items-center justify-around rounded-2xl border-[3px] border-ink px-4"
              style={{ backgroundColor: dish.accentColor }}
            >
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onPointerEnter={() => isDragging && handleSliceHit(idx)}
                  onPointerDown={() => handleSliceHit(idx)}
                  className={`flex h-28 w-10 items-center justify-center transition-all ${
                    slicedLines[idx] ? 'scale-110' : 'hover:scale-105'
                  }`}
                >
                  <div
                    className={`h-full w-1.5 rounded-full ${
                      slicedLines[idx]
                        ? 'bg-mint shadow-[0_0_0_2px_#4A3728]'
                        : 'border-l-[3px] border-dashed border-ink'
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="pointer-events-none absolute bottom-2 font-mono text-[11px] font-bold text-ink/70">
              CUTS: {slicedLines.filter(Boolean).length} / 3
            </span>
          </div>
        )}

        {dish.minigame === 'press' && (
          <div className="flex flex-col items-center gap-4 rounded-xl border-2 border-ink bg-[#EFE4D2] p-5">
            <div className="relative h-8 w-full overflow-hidden rounded-full border-2 border-ink bg-white">
              <div className="absolute top-0 h-full bg-mint/80" style={{ left: '52%', width: '41%' }} />
              <div className="absolute top-0 h-full border-x-2 border-ink bg-[#FCE39D]" style={{ left: '68%', width: '14%' }} />
              <div
                className="h-full bg-salmon transition-all duration-75"
                style={{ width: `${charge}%` }}
              />
            </div>
            <button
              type="button"
              onPointerDown={() => {
                setCharge(0);
                setReleased(false);
                setHolding(true);
              }}
              onPointerUp={handlePressRelease}
              onPointerLeave={handlePressRelease}
              className="w-full rounded-xl border-[3px] border-ink bg-mustard py-4 font-display text-base font-extrabold text-ink shadow-[0_4px_0_#4A3728] active:translate-y-1 active:shadow-none"
            >
              {holding ? 'RELEASE IN GOLD FOR PERFECT!' : 'HOLD TO PRESS TAMAGO'}
            </button>
          </div>
        )}

        {dish.minigame === 'roll' && (
          <div
            className="flex h-44 touch-none flex-col items-center justify-end rounded-xl border-2 border-ink bg-[#DEC395] p-4"
            onPointerDown={(e) => {
              lastYRef.current = e.clientY;
            }}
            onPointerMove={(e) => handleRollMove(e.clientY)}
            onPointerUp={() => {
              lastYRef.current = null;
            }}
            onPointerLeave={() => {
              lastYRef.current = null;
            }}
          >
            <div
              className="flex h-11 w-56 items-center justify-center rounded-xl border-[3px] border-ink bg-[#3B423F] font-mono text-xs font-extrabold text-white transition-transform"
              style={{ transform: `translateY(${-rollProgress * 0.85}px)` }}
            >
              🍣 DRAG UP ↑ — {Math.round(rollProgress)}%
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
