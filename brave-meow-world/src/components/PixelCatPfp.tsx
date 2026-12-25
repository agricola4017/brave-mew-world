import React from 'react';
import { CatDef } from '../types';

interface PixelCatPfpProps {
  cat: CatDef;
  size?: number;
  locked?: boolean;
}

/**
 * Crisp 12x12 pixel-art Citizen ID PFP for bulk lists, dossiers, and HUD badges.
 * Features Grade-specific backgrounds & frames (C: Standard, A: Mint Officer, S: Gold Politburo + Crown/Sparkles).
 */
export const PixelCatPfp: React.FC<PixelCatPfpProps> = ({
  cat,
  size = 46,
  locked = false,
}) => {
  const bg = locked
    ? '#DDD5C7'
    : cat.grade === 'S'
      ? '#FCE39D'
      : cat.grade === 'A'
        ? '#C8E6D5'
        : '#EFE6D5';

  const borderColor = locked
    ? '#4A3728'
    : cat.grade === 'S'
      ? '#D49A2A'
      : cat.grade === 'A'
        ? '#4B8F6B'
        : '#4A3728';

  const fur = locked ? '#9E9488' : cat.bodyColor;
  const ear = locked ? '#8A8075' : cat.accentColor;
  const darkCoat = !locked && (cat.pattern === 'tuxedo' || cat.pattern === 'black');
  const eye = darkCoat ? '#FFF9F0' : '#4A3728';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className="shrink-0 rounded-lg"
      style={{ border: `2.5px solid ${borderColor}` }}
      aria-label={`${cat.name} pixel portrait`}
    >
      {/* Background */}
      <rect width="12" height="12" fill={bg} />

      {/* S-Grade Corner Sparkles */}
      {!locked && cat.grade === 'S' && (
        <>
          <rect x="1" y="1" width="1" height="1" fill="#FFFDF9" />
          <rect x="10" y="1" width="1" height="1" fill="#FFFDF9" />
        </>
      )}

      {/* Ears */}
      <rect x="2" y="2" width="2" height="2" fill={fur} />
      <rect x="8" y="2" width="2" height="2" fill={ear} />

      {/* Head */}
      <rect x="2" y="4" width="8" height="6" fill={fur} />
      <rect x="3" y="3" width="6" height="1" fill={fur} />

      {/* Pattern accents */}
      {!locked && (cat.pattern === 'calico' || cat.pattern === 'tortie') && (
        <rect x="7" y="4" width="3" height="2" fill={cat.accentColor} />
      )}
      {!locked && (cat.pattern === 'tuxedo' || cat.pattern === 'peach_bicolor') && (
        <rect x="4" y="8" width="4" height="2" fill="#FFFDF9" />
      )}
      {!locked && cat.pattern === 'siamese' && (
        <rect x="4" y="5" width="4" height="3" fill="#7C6253" />
      )}

      {/* Eyes */}
      <rect x="4" y="6" width="1" height="1" fill={eye} />
      <rect x="7" y="6" width="1" height="1" fill={eye} />

      {/* Blush */}
      {!locked && (
        <>
          <rect x="3" y="7" width="1" height="1" fill="#F6A896" />
          <rect x="8" y="7" width="1" height="1" fill="#F6A896" />
        </>
      )}

      {/* Dystopian & Grade Accessories */}
      {!locked && cat.accessory === 'tie' && <rect x="5" y="10" width="2" height="2" fill="#E05A47" />}
      {!locked && cat.accessory === 'beret' && <rect x="3" y="2" width="6" height="1" fill="#D95D5D" />}
      {!locked && cat.accessory === 'hardhat' && <rect x="3" y="2" width="6" height="1" fill="#F4C44E" />}
      {!locked && cat.accessory === 'visor' && <rect x="3" y="3" width="6" height="1" fill="#88C9A1" />}
      {!locked && cat.accessory === 'scarf' && <rect x="3" y="10" width="6" height="1" fill="#88C9A1" />}
      {!locked && cat.accessory === 'medal' && <rect x="5" y="10" width="2" height="2" fill="#F4C44E" />}
      {!locked && cat.accessory === 'headset' && (
        <>
          <rect x="1" y="5" width="1" height="3" fill="#88C9A1" />
          <rect x="10" y="5" width="1" height="3" fill="#88C9A1" />
        </>
      )}
      {!locked && cat.accessory === 'monocle' && (
        <rect x="7" y="5" width="2" height="2" fill="none" stroke="#D4A359" strokeWidth="0.7" />
      )}
      {!locked && (cat.grade === 'S' || cat.accessory === 'crown' || cat.accessory === 'cape') && (
        <rect x="4" y="1" width="4" height="1" fill="#E0A42B" />
      )}
    </svg>
  );
};
