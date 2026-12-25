import React from 'react';
import { CatDef, PlateQuality, SushiId } from '../types';

interface NekoSpriteProps {
  cat: CatDef;
  mood?: 'waiting' | 'happy' | 'frustrated' | 'angry' | 'sleeping' | 'squished';
  size?: number;
  className?: string;
}

const BODY_PATH =
  'M52 20 C67 20, 77 28, 77 41 C77 48, 74 52, 72 54 C79 59, 83 68, 81 77 C79 84, 68 86, 52 86 C36 86, 25 84, 23 77 C21 68, 25 59, 32 54 C30 52, 27 48, 27 41 C27 28, 37 20, 52 20 Z';

/**
 * Minimalist Neko Atsume-inspired flat-line SVG cat sprite:
 * Warm dark-brown ink outlines (#4A3728), soft matte pastel fills, chubby head + plump pear-loaf body,
 * curled tail, sparkling eye catchlights, and tiered Officer (A) / Politburo (S) accessories.
 */
export const NekoSprite: React.FC<NekoSpriteProps> = ({
  cat,
  mood = 'waiting',
  size = 76,
  className = '',
}) => {
  const bodyFill = cat.bodyColor;
  const ink = '#4A3728';
  const darkCoat = cat.pattern === 'tuxedo' || cat.pattern === 'black';
  const eyeColor = darkCoat ? '#FFF9F0' : ink;
  const catchColor = darkCoat ? ink : '#FFFFFF';
  const noseColor = darkCoat ? '#F7B2A8' : '#F28F82';
  const isAngry = mood === 'angry';
  const isTabby =
    cat.pattern === 'gray_tabby' || cat.pattern === 'ginger' || cat.pattern === 'gold_imperial';

  const leftEarColor = cat.pattern === 'siamese' ? '#6D5447' : bodyFill;
  const rightEarColor =
    cat.pattern === 'calico' || cat.pattern === 'tortie'
      ? cat.accentColor
      : cat.pattern === 'siamese'
        ? '#6D5447'
        : bodyFill;
  const tailColor =
    cat.pattern === 'siamese' ? '#6D5447' : cat.pattern === 'calico' ? '#E89B5B' : bodyFill;
  const pawColor =
    cat.pattern === 'tuxedo' || cat.pattern === 'peach_bicolor'
      ? '#FFFDF9'
      : cat.pattern === 'siamese'
        ? '#6D5447'
        : bodyFill;
  const blushOpacity = mood === 'happy' ? 0.92 : isAngry ? 0.9 : 0.72;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 110 98"
      className={className}
      aria-label={cat.name}
    >
      {/* Politburo S-Grade Golden Aura & Sparkles */}
      {cat.grade === 'S' && (
        <>
          <circle cx="52" cy="52" r="41" fill="#FCE39D" opacity="0.3" />
          <path d="M12 24 L14 19 L16 24 L21 26 L16 28 L14 33 L12 28 L7 26 Z" fill="#F4C44E" stroke={ink} strokeWidth="1.2" />
          <path d="M88 21 L89.5 17 L91 21 L95 22.5 L91 24 L89.5 28 L88 24 L84 22.5 Z" fill="#F4C44E" stroke={ink} strokeWidth="1.2" />
        </>
      )}

      {/* Ground Shadow */}
      <ellipse cx="52" cy="88" rx="31" ry="6.5" fill={ink} opacity="0.13" />

      {/* Curled Neko Tail */}
      <path
        d="M77 73 C93 73, 100 59, 95 49 C92 43, 84 44, 85 50 C85 54, 89 58, 84 64 C81 67, 77 67, 74 66"
        fill={tailColor}
        stroke={ink}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {isTabby && (
        <path
          d="M88 68 L93 64 M91 58 L96 56 M89 49 L93 47"
          stroke={cat.accentColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      )}

      {/* S-Grade Royal Velvet Cape (behind body) */}
      {cat.accessory === 'cape' && (
        <path
          d="M22 55 C14 67, 15 80, 27 83 L77 83 C89 80, 90 67, 82 55 Z"
          fill="#C84B4B"
          stroke={ink}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      )}

      {/* Ears (airplane ears when angry!) */}
      {isAngry ? (
        <>
          <path d="M29 33 Q12 24, 17 19 Q24 17, 40 24 Z" fill={leftEarColor} stroke={ink} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M27 30 Q18 24, 21 21 Q26 20, 35 24 Z" fill="#F7B7B0" opacity="0.8" />
          <path d="M75 33 Q92 24, 87 19 Q80 17, 64 24 Z" fill={rightEarColor} stroke={ink} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M77 30 Q86 24, 83 21 Q78 20, 69 24 Z" fill="#F7B7B0" opacity="0.8" />
        </>
      ) : (
        <>
          <path d="M29 33 Q24 14, 34 15 Q41 16, 45 23 Z" fill={leftEarColor} stroke={ink} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M31 29 Q29 19, 34 19 Q38 20, 41 24 Z" fill="#F7B7B0" opacity="0.82" />
          <path d="M75 33 Q80 14, 70 15 Q63 16, 59 23 Z" fill={rightEarColor} stroke={ink} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M73 29 Q75 19, 70 19 Q66 20, 63 24 Z" fill="#F7B7B0" opacity="0.82" />
        </>
      )}

      {/* Plump Neko Atsume Head & Pear-Loaf Body Fill */}
      <path d={BODY_PATH} fill={bodyFill} />

      {/* Pattern Markings */}
      {cat.pattern === 'calico' && (
        <>
          <path d="M55 20 C68 21, 77 29, 77 41 C69 43, 60 36, 55 20 Z" fill="#E89B5B" />
          <path d="M24 55 C31 53, 38 61, 35 72 C27 73, 22 65, 24 55 Z" fill="#5C473C" />
          <ellipse cx="73" cy="70" rx="7" ry="6" fill="#E89B5B" opacity="0.9" />
        </>
      )}
      {cat.pattern === 'tortie' && (
        <>
          <path d="M53 20 C67 22, 76 30, 77 42 C68 43, 59 35, 53 20 Z" fill="#E59F65" />
          <path d="M24 56 C32 53, 39 62, 35 74 C27 74, 22 66, 24 56 Z" fill="#F4D37B" opacity="0.82" />
          <ellipse cx="72" cy="68" rx="6" ry="5" fill="#E59F65" opacity="0.85" />
        </>
      )}
      {cat.pattern === 'tuxedo' && (
        <>
          <ellipse cx="52" cy="48" rx="13" ry="8.5" fill="#FFFDF9" />
          <path d="M39 54 Q52 51 65 54 C67 70, 62 84, 52 85 C42 84, 37 70, 39 54 Z" fill="#FFFDF9" />
        </>
      )}
      {cat.pattern === 'peach_bicolor' && (
        <path d="M52 38 L66 53 C68 69, 62 84, 52 85 C42 84, 36 69, 38 53 Z" fill="#FFFDF9" />
      )}
      {cat.pattern === 'siamese' && (
        <>
          <ellipse cx="52" cy="43" rx="16" ry="11" fill="#7C6253" opacity="0.88" />
          <ellipse cx="52" cy="44" rx="11" ry="7.5" fill="#6D5447" opacity="0.55" />
        </>
      )}
      {cat.pattern === 'cream_spot' && (
        <>
          <circle cx="34" cy="31" r="6.5" fill="#D6A77A" opacity="0.88" />
          <circle cx="72" cy="66" r="7.5" fill="#D6A77A" opacity="0.88" />
          <circle cx="31" cy="70" r="4.5" fill="#D6A77A" opacity="0.75" />
        </>
      )}
      {isTabby && (
        <>
          <path d="M46 21 L47 28 M52 20 L52 29 M58 21 L57 28" stroke={cat.accentColor} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M27 38 L33 39 M27 43 L32 43 M77 38 L71 39 M77 43 L72 43" stroke={cat.accentColor} strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="52" cy="71" rx="17" ry="11" fill="#FFFDF9" opacity="0.45" />
        </>
      )}
      {bodyFill === '#FFFFFF' && (
        <ellipse cx="52" cy="71" rx="18" ry="11" fill="#FAF3E6" opacity="0.75" />
      )}

      {/* Subtle Fur Gloss Highlight for A & S Grades */}
      {cat.grade !== 'C' && (
        <path d="M36 27 Q47 22 60 24" fill="none" stroke="#FFFFFF" strokeWidth="2.6" opacity="0.48" strokeLinecap="round" />
      )}

      {/* Crisp Body Outline on Top of Markings */}
      <path d={BODY_PATH} fill="none" stroke={ink} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Whiskers */}
      <path d="M26 44 L15 42 M26 48.5 L15 50 M78 44 L89 42 M78 48.5 L89 50" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />

      {/* Eyes */}
      {mood === 'happy' ? (
        <>
          <path d="M36.5 42 Q41 36.5 45.5 42" fill="none" stroke={eyeColor} strokeWidth="2.7" strokeLinecap="round" />
          <path d="M58.5 42 Q63 36.5 67.5 42" fill="none" stroke={eyeColor} strokeWidth="2.7" strokeLinecap="round" />
        </>
      ) : mood === 'sleeping' ? (
        <>
          <path d="M37 41 Q41 44 45 41" fill="none" stroke={eyeColor} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M59 41 Q63 44 67 41" fill="none" stroke={eyeColor} strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : mood === 'angry' ? (
        <>
          <path d="M35.5 36.5 L45.5 41 M68.5 36.5 L58.5 41" stroke="#E05A47" strokeWidth="2.9" strokeLinecap="round" />
          <circle cx="41" cy="42.5" r="2.6" fill={eyeColor} />
          <circle cx="40.2" cy="41.6" r="0.9" fill={catchColor} />
          <circle cx="63" cy="42.5" r="2.6" fill={eyeColor} />
          <circle cx="62.2" cy="41.6" r="0.9" fill={catchColor} />
        </>
      ) : mood === 'frustrated' ? (
        <>
          <path d="M36 37.5 L45 40 M68 37.5 L59 40" stroke={eyeColor} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="41" cy="42.2" r="2.5" fill={eyeColor} />
          <circle cx="63" cy="42.2" r="2.5" fill={eyeColor} />
        </>
      ) : mood === 'squished' ? (
        <>
          <circle cx="40" cy="41" r="5.2" fill="#FFFDF9" stroke={ink} strokeWidth="2.1" />
          <circle cx="40.8" cy="41" r="2" fill={ink} />
          <circle cx="39.8" cy="39.8" r="0.8" fill="#FFFFFF" />
          <circle cx="64" cy="41" r="5.2" fill="#FFFDF9" stroke={ink} strokeWidth="2.1" />
          <circle cx="63.2" cy="41" r="2" fill={ink} />
          <circle cx="62.2" cy="39.8" r="0.8" fill="#FFFFFF" />
        </>
      ) : (
        <>
          <circle cx="41" cy="41" r="3.2" fill={eyeColor} />
          <circle cx="40" cy="39.8" r="1.1" fill={catchColor} />
          <circle cx="63" cy="41" r="3.2" fill={eyeColor} />
          <circle cx="62" cy="39.8" r="1.1" fill={catchColor} />
        </>
      )}

      {/* Tiny Pink Triangle Nose */}
      <polygon points="49.5,44 54.5,44 52,46.8" fill={noseColor} />

      {/* Mouth */}
      {mood === 'angry' ? (
        <path d="M46.5 51 Q52 46.8 57.5 51" fill="none" stroke="#E05A47" strokeWidth="2.4" strokeLinecap="round" />
      ) : mood === 'squished' ? (
        <ellipse cx="52" cy="50.5" rx="4.2" ry="3.2" fill="#F28F82" stroke={ink} strokeWidth="2" />
      ) : mood === 'frustrated' ? (
        <path d="M47.5 50 Q52 47.8 56.5 50" fill="none" stroke={eyeColor} strokeWidth="2.1" strokeLinecap="round" />
      ) : mood === 'sleeping' ? (
        <path d="M49 49 Q52 50.8 55 49" fill="none" stroke={eyeColor} strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M47 48.5 Q49.5 51.5 52 48.5 Q54.5 51.5 57 48.5" fill="none" stroke={eyeColor} strokeWidth="2.1" strokeLinecap="round" />
      )}

      {/* Rosy Cheeks */}
      <ellipse cx="34" cy="46.5" rx="4.6" ry="2.5" fill="#F6A896" opacity={blushOpacity} />
      <ellipse cx="70" cy="46.5" rx="4.6" ry="2.5" fill="#F6A896" opacity={blushOpacity} />

      {/* Officer A-Grade Gold Trim Collar */}
      {cat.grade === 'A' && cat.accessory !== 'scarf' && cat.accessory !== 'medal' && (
        <path d="M35 55 Q52 61 69 55" fill="none" stroke="#D4A359" strokeWidth="2.8" strokeLinecap="round" />
      )}

      {/* Dystopian & Grade Accessories */}
      {cat.accessory === 'tie' && (
        <>
          <path d="M49 56 L55 56 L56.5 69 L52 74 L47.5 69 Z" fill="#E05A47" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
          <rect x="48.5" y="54.5" width="7" height="3.5" rx="1.5" fill="#E05A47" stroke={ink} strokeWidth="1.8" />
        </>
      )}
      {cat.accessory === 'beret' && (
        <>
          <path d="M33 21 C38 10, 65 10, 71 20 C62 23, 42 23, 33 21 Z" fill="#D95D5D" stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M51 11 L53 8" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {cat.accessory === 'monocle' && (
        <>
          <circle cx="63" cy="41" r="6.6" fill="#E6F4F1" fillOpacity="0.45" stroke="#D4A359" strokeWidth="2.2" />
          <path d="M69 44 Q73 52 72 60" fill="none" stroke="#D4A359" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      {cat.accessory === 'visor' && (
        <path d="M34 25 Q52 17 70 25 L67 30 Q52 25 37 30 Z" fill="#88C9A1" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
      )}
      {cat.accessory === 'hardhat' && (
        <path d="M35 23 C36 12, 68 12, 69 23 L74 24.5 L30 24.5 Z" fill="#F4C44E" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
      )}
      {cat.accessory === 'scarf' && (
        <>
          <path d="M34 54 Q52 61 70 54 L68 61 Q52 67 36 61 Z" fill="#88C9A1" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M61 59 L66 71 L60 72 L56 61 Z" fill="#88C9A1" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
        </>
      )}
      {cat.accessory === 'headset' && (
        <>
          <path d="M27 40 C27 17, 77 17, 77 40" fill="none" stroke={ink} strokeWidth="2.4" />
          <rect x="23" y="36" width="6" height="10" rx="3" fill="#88C9A1" stroke={ink} strokeWidth="2" />
          <rect x="75" y="36" width="6" height="10" rx="3" fill="#88C9A1" stroke={ink} strokeWidth="2" />
        </>
      )}
      {cat.accessory === 'medal' && (
        <>
          <path d="M44 55 L52 63 L60 55" fill="none" stroke="#E05A47" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="52" cy="67" r="4.6" fill="#F4C44E" stroke={ink} strokeWidth="2" />
        </>
      )}
      {cat.accessory === 'cape' && (
        <circle cx="52" cy="57" r="3" fill="#F4C44E" stroke={ink} strokeWidth="1.6" />
      )}
      {(cat.accessory === 'crown' || cat.accessory === 'cape' || cat.grade === 'S') && (
        <path d="M41 21 L44 10 L52 16.5 L60 10 L63 21 Z" fill="#F4C44E" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
      )}

      {/* Tucked Little Paws with Delicate Toe Lines */}
      <ellipse cx="40" cy="84" rx="7.5" ry="4.5" fill={pawColor} stroke={ink} strokeWidth="2.4" />
      <path d="M38 82.5 L38 86 M42 82.5 L42 86" stroke={ink} strokeWidth="1.3" strokeLinecap="round" opacity="0.55" />
      <ellipse cx="64" cy="84" rx="7.5" ry="4.5" fill={pawColor} stroke={ink} strokeWidth="2.4" />
      <path d="M62 82.5 L62 86 M66 82.5 L66 86" stroke={ink} strokeWidth="1.3" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
};

/**
 * Crisp Pixel-Art Sushi Dish Sprite for Conveyor Belt & Craving Bubbles
 */
export const SushiPlateSprite: React.FC<{
  dishId: SushiId;
  quality?: PlateQuality;
  size?: number;
  automated?: boolean;
}> = ({ dishId, quality = 'Fair', size = 40 }) => {
  const h = Math.round(size * 0.72);
  return (
    <svg
      width={size}
      height={h}
      viewBox="0 0 14 10"
      shapeRendering="crispEdges"
      className="block"
      aria-label={dishId}
    >
      {dishId === 'salmon_nigiri' && (
        <>
          <rect x="2" y="5" width="10" height="4" fill="#FFFDF9" />
          <rect x="1" y="2" width="12" height="4" fill="#F68E73" />
          <rect x="2" y="1" width="10" height="1" fill="#F68E73" />
          <rect x="3" y="2" width="1" height="3" fill="#FFE6DC" />
          <rect x="6" y="2" width="1" height="3" fill="#FFE6DC" />
          <rect x="9" y="2" width="1" height="3" fill="#FFE6DC" />
          <rect x="2" y="9" width="10" height="1" fill="#4A3728" opacity="0.25" />
        </>
      )}
      {dishId === 'tamago' && (
        <>
          <rect x="2" y="5" width="10" height="4" fill="#FFFDF9" />
          <rect x="1" y="2" width="12" height="4" fill="#F5D376" />
          <rect x="2" y="1" width="10" height="1" fill="#F9E29C" />
          <rect x="6" y="1" width="2" height="8" fill="#3B423F" />
        </>
      )}
      {dishId === 'tuna_maki' && (
        <>
          <rect x="1" y="2" width="5" height="6" fill="#3B423F" />
          <rect x="2" y="3" width="3" height="4" fill="#FFFDF9" />
          <rect x="3" y="4" width="1" height="2" fill="#E36562" />
          <rect x="8" y="2" width="5" height="6" fill="#3B423F" />
          <rect x="9" y="3" width="3" height="4" fill="#FFFDF9" />
          <rect x="10" y="4" width="1" height="2" fill="#E36562" />
        </>
      )}
      {quality === 'Perfect' && <rect x="12" y="0" width="2" height="2" fill="#FCE39D" />}
    </svg>
  );
};
