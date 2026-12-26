import { ArrowRight, Check, Crown, Landmark, Lock, Play, ShieldAlert, Sparkles } from 'lucide-react';
import { ATM_MISSION_META } from '../data/atmMission';
import { ROADMAP_LEVELS } from '../data/roadmap';
import type { RoadmapLevel } from '../types/quest';

interface QuestMapBoardProps {
  level1Completed: boolean;
  level2Completed: boolean;
  level3Completed: boolean;
  level4Completed: boolean;
  level5Completed: boolean;
  level6Completed: boolean;
  level7Completed: boolean;
  atmCompleted: boolean;
  atmChallengesSolved: number;
  selectedLevelNumber: number;
  onSelectLevel: (levelNumber: number) => void;
  onPlayLevel1: () => void;
  onPlayLevel2: () => void;
  onPlayLevel3: () => void;
  onPlayLevel4: () => void;
  onPlayLevel5: () => void;
  onPlayLevel6: () => void;
  onPlayLevel7: () => void;
  onPlayAtmMission: () => void;
}

const TOTAL_LEVELS = ROADMAP_LEVELS.length;
const MAP_W = 1000;
const MAP_H = 880;

/**
 * 4-row dramatic serpentine S-curve inside viewBox 0 0 1000 880 for 20 levels.
 * Row 1 (L -> R):  1 ->  5 across the northern castle ridge
 * Row 2 (R -> L):  6 -> 10 across the waterfall canyon & pond valley
 * Row 3 (L -> R): 11 -> 15 through the emerald forest ridge
 * Row 4 (R -> L): 16 -> 20 descending to the golden capstone summit
 */
const MAP_NODE_POSITIONS: Record<number, { x: number; y: number }> = {
  1: { x: 148, y: 162 },
  2: { x: 320, y: 108 },
  3: { x: 500, y: 92 },
  4: { x: 682, y: 112 },
  5: { x: 842, y: 166 },

  6: { x: 842, y: 316 },
  7: { x: 676, y: 356 },
  8: { x: 498, y: 322 },
  9: { x: 322, y: 290 },
  10: { x: 158, y: 330 },

  11: { x: 158, y: 504 },
  12: { x: 326, y: 548 },
  13: { x: 500, y: 518 },
  14: { x: 674, y: 492 },
  15: { x: 836, y: 534 },

  16: { x: 836, y: 680 },
  17: { x: 670, y: 728 },
  18: { x: 500, y: 698 },
  19: { x: 332, y: 736 },
  20: { x: 162, y: 684 },
};

/**
 * Smooth cubic-bezier S-curve passing dead-center through every medallion
 * with wide dramatic hairpin turns on both sides.
 */
const S_CURVE_PATH_D = [
  'M 148 162',
  // Row 1: 1 -> 5
  'C 198 124, 252 112, 320 108',
  'C 386 102, 434 88, 500 92',
  'C 568 96, 622 98, 682 112',
  'C 748 126, 798 140, 842 166',
  // East hairpin: 5 -> 6
  'C 938 196, 948 282, 842 316',
  // Row 2: 6 -> 10
  'C 782 338, 738 358, 676 356',
  'C 608 354, 558 332, 498 322',
  'C 432 310, 384 286, 322 290',
  'C 256 294, 212 308, 158 330',
  // West hairpin: 10 -> 11
  'C 62 368, 58 468, 158 504',
  // Row 3: 11 -> 15
  'C 218 528, 264 550, 326 548',
  'C 394 546, 440 528, 500 518',
  'C 564 508, 612 488, 674 492',
  'C 738 496, 784 510, 836 534',
  // East hairpin: 15 -> 16
  'C 936 566, 938 648, 836 680',
  // Row 4: 16 -> 20
  'C 776 702, 734 730, 670 728',
  'C 604 726, 560 704, 500 698',
  'C 434 692, 392 738, 332 736',
  'C 264 734, 218 714, 162 684',
].join(' ');

/**
 * Concise medallion plaque labels for tight map readability.
 * Full exact titles remain in ROADMAP_LEVELS, aria-label, and the inspector card.
 */
const MAP_SHORT_LABELS: Record<number, string> = {
  1: 'History of C & Structure',
  2: 'Variables & Data Types',
  3: 'C Tokens & Syntax',
  4: 'Input & Output',
  5: 'Operators & Expressions',
  6: 'Decision Making',
  7: 'Loops & Iterations',
  8: 'Pattern Programming',
  9: 'Arrays',
  10: 'Strings',
  11: 'Functions',
  12: 'Pointers',
  13: 'Storage Classes & Memory',
  14: 'Structs, Unions & Enums',
  15: 'Dynamic Memory',
  16: 'File Handling',
  17: 'Adv. Preprocessor',
  18: 'Advanced C Concepts',
  19: 'Error Handling & Debug',
  20: 'Final CodeVerse 🏆',
};

function getShortLabel(level: RoadmapLevel): string {
  return MAP_SHORT_LABELS[level.number] ?? level.title;
}

/**
 * Generates the mobile vertical S-curve trail geometry.
 * Alternates smoothly left -> center -> right -> center -> left inside viewBox 0 0 360 H.
 */
const MOBILE_ROW_H = 102;
const MOBILE_PAD_TOP = 80;
const MOBILE_PAD_BOTTOM = 76;
const MOBILE_CANVAS_H =
  MOBILE_PAD_TOP + (TOTAL_LEVELS - 1) * MOBILE_ROW_H + MOBILE_PAD_BOTTOM;

function getMobileNodePos(index: number): { x: number; y: number; side: 'left' | 'right' } {
  const wave = [74, 180, 286, 180];
  const x = wave[index % wave.length];
  const y = MOBILE_PAD_TOP + index * MOBILE_ROW_H;
  const side: 'left' | 'right' = x >= 180 ? 'left' : 'right';
  return { x, y, side };
}

const MOBILE_S_PATH_D = ROADMAP_LEVELS.map((_, i) => {
  const curr = getMobileNodePos(i);
  if (i === 0) return `M ${curr.x} ${curr.y}`;
  const prev = getMobileNodePos(i - 1);
  const midY = (prev.y + curr.y) / 2;
  return `C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
}).join(' ');

function getNodeState(
  level: RoadmapLevel,
  level1Completed: boolean,
  level2Completed: boolean,
  level3Completed: boolean,
  level4Completed: boolean,
  level5Completed: boolean,
  level6Completed: boolean,
  level7Completed: boolean
): 'completed' | 'active' | 'unlocked-next' | 'locked' {
  if (level.number === 1) {
    return level1Completed ? 'completed' : 'active';
  }
  if (level.number === 2) {
    if (!level1Completed) return 'locked';
    return level2Completed ? 'completed' : 'active';
  }
  if (level.number === 3) {
    if (!level1Completed || !level2Completed) return 'locked';
    return level3Completed ? 'completed' : 'active';
  }
  if (level.number === 4) {
    if (!level1Completed || !level2Completed || !level3Completed) return 'locked';
    return level4Completed ? 'completed' : 'active';
  }
  if (level.number === 5) {
    if (!level1Completed || !level2Completed || !level3Completed || !level4Completed) return 'locked';
    return level5Completed ? 'completed' : 'active';
  }
  if (level.number === 6) {
    if (
      !level1Completed ||
      !level2Completed ||
      !level3Completed ||
      !level4Completed ||
      !level5Completed
    ) {
      return 'locked';
    }
    return level6Completed ? 'completed' : 'active';
  }
  if (level.number === 7) {
    if (
      !level1Completed ||
      !level2Completed ||
      !level3Completed ||
      !level4Completed ||
      !level5Completed ||
      !level6Completed
    ) {
      return 'locked';
    }
    return level7Completed ? 'completed' : 'active';
  }
  if (level.number === 8 && level7Completed) {
    return 'unlocked-next';
  }
  return 'locked';
}

export function QuestMapBoard({
  level1Completed,
  level2Completed,
  level3Completed,
  level4Completed,
  level5Completed,
  level6Completed,
  level7Completed,
  atmCompleted,
  atmChallengesSolved,
  selectedLevelNumber,
  onSelectLevel,
  onPlayLevel1,
  onPlayLevel2,
  onPlayLevel3,
  onPlayLevel4,
  onPlayLevel5,
  onPlayLevel6,
  onPlayLevel7,
  onPlayAtmMission,
}: QuestMapBoardProps) {
  const isAtmSelected = selectedLevelNumber === 0;
  const atmUnlocked =
    level1Completed &&
    level2Completed &&
    level3Completed &&
    level4Completed &&
    level5Completed &&
    level6Completed;
  const selectedLevel =
    ROADMAP_LEVELS.find((l) => l.number === selectedLevelNumber) ?? ROADMAP_LEVELS[0];
  const selectedState = getNodeState(
    selectedLevel,
    level1Completed,
    level2Completed,
    level3Completed,
    level4Completed,
    level5Completed,
    level6Completed,
    level7Completed
  );

  return (
    <section aria-labelledby="quest-map-heading" className="space-y-5">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-amber-300">
            Adventure Quest Map · {TOTAL_LEVELS} Levels
          </p>
          <h2
            id="quest-map-heading"
            className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl"
          >
            Choose Your Level
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true" />
            Active
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
            Completed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500" aria-hidden="true" />
            Locked
          </span>
        </div>
      </div>

      {/* ================================================================= */}
      {/* DESKTOP / TABLET — 20-Level Serpentine S-Curve Island Map         */}
      {/* ================================================================= */}
      <div className="hidden overflow-hidden rounded-2xl border border-indigo-300/25 bg-[#0D1A3B] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.88)] md:block">
        <div className="relative aspect-[1000/880] w-full select-none">
          <svg
            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="smSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F1F4B" />
                <stop offset="38%" stopColor="#1E3A7A" />
                <stop offset="76%" stopColor="#2A3C76" />
                <stop offset="100%" stopColor="#101A3B" />
              </linearGradient>
              <radialGradient id="smDawnGlow" cx="16%" cy="14%" r="34%">
                <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.34" />
                <stop offset="45%" stopColor="#F472B6" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#1E3A7A" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="smSummitGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.56" />
                <stop offset="52%" stopColor="#F59E0B" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="smMountainFar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4F72C4" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#182A5A" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient id="smCliffBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5E405D" />
                <stop offset="48%" stopColor="#3B2950" />
                <stop offset="100%" stopColor="#1A1736" />
              </linearGradient>
              <linearGradient id="smCliffShade" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#291E43" />
                <stop offset="100%" stopColor="#12102A" />
              </linearGradient>
              <linearGradient id="smLandTop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4ADE80" />
                <stop offset="35%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
              <linearGradient id="smTerrainBand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34D399" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.94" />
              </linearGradient>
              <linearGradient id="smWater" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.92" />
                <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.86" />
                <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.28" />
              </linearGradient>
              <filter id="smPathGlow" x="-12%" y="-12%" width="124%" height="124%">
                <feGaussianBlur stdDeviation="3.8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Twilight Sky Backdrop */}
            <rect x="0" y="0" width={MAP_W} height={MAP_H} fill="url(#smSky)" />
            <rect x="0" y="0" width={MAP_W} height={MAP_H} fill="url(#smDawnGlow)" />

            {/* Soft Stars */}
            <g fill="#E0F2FE" opacity="0.72">
              <circle cx="242" cy="26" r="1.6" />
              <circle cx="386" cy="18" r="2" />
              <circle cx="546" cy="24" r="1.4" />
              <circle cx="700" cy="28" r="1.8" />
              <circle cx="848" cy="40" r="1.5" />
              <circle cx="932" cy="82" r="2" />
              <circle cx="964" cy="252" r="1.5" />
              <circle cx="36" cy="280" r="1.7" />
              <circle cx="28" cy="496" r="1.5" />
              <circle cx="962" cy="596" r="1.7" />
              <circle cx="48" cy="798" r="1.6" />
            </g>

            {/* Distant Mountain Range */}
            <path
              d="M0 245 L98 148 L215 215 L360 98 L495 190 L640 86 L780 176 L918 110 L1000 178 V340 H0 Z"
              fill="url(#smMountainFar)"
            />

            {/* Upper Sky Clouds */}
            <g fill="#CBD5E1" opacity="0.2">
              <ellipse cx="420" cy="42" rx="68" ry="15" />
              <ellipse cx="464" cy="36" rx="40" ry="13" />
              <ellipse cx="786" cy="56" rx="76" ry="17" />
              <ellipse cx="838" cy="48" rx="42" ry="13" />
            </g>

            {/* Sculpted Continuous Floating Island Cliff Underbelly */}
            <path
              d="M52 216
                 Q36 420 56 646
                 Q66 756 156 806
                 Q312 854 500 848
                 Q712 854 868 802
                 Q948 766 958 634
                 Q972 440 956 266
                 Q942 162 852 122
                 Q680 56 490 54
                 Q232 58 112 126
                 Q62 158 52 216 Z"
              fill="url(#smCliffBody)"
            />

            {/* Dramatic Cliff Shadow Facets */}
            <path
              d="M92 746 L176 626 L268 814 Q172 806 92 746 Z"
              fill="url(#smCliffShade)"
              opacity="0.7"
            />
            <path
              d="M420 842 L512 698 L628 840 Q522 854 420 842 Z"
              fill="url(#smCliffShade)"
              opacity="0.6"
            />
            <path
              d="M780 816 L868 654 L944 714 Q902 786 780 816 Z"
              fill="url(#smCliffShade)"
              opacity="0.68"
            />

            {/* Flowing Emerald Island Mass sculpted AROUND 4-Row S-Curve */}
            <path
              d={S_CURVE_PATH_D}
              fill="none"
              stroke="#065F46"
              strokeWidth="148"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={S_CURVE_PATH_D}
              fill="none"
              stroke="url(#smLandTop)"
              strokeWidth="128"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Soft interior meadow fill bridging the valley loops */}
            <path
              d="M150 155
                 C300 62, 720 62, 855 162
                 C942 222, 946 312, 845 370
                 C720 436, 300 412, 165 446
                 C76 472, 74 584, 170 618
                 C318 666, 728 620, 845 656
                 C922 698, 868 784, 690 806
                 C490 830, 290 822, 156 760
                 C72 720, 74 610, 148 548
                 Z"
              fill="url(#smTerrainBand)"
              opacity="0.3"
            />

            {/* Cascading Waterfall springing between Level 4/5 and flowing under Bridge (6 <-> 7) */}
            <g>
              <path
                d="M732 184 Q756 172 780 184 L776 202 Q756 196 736 202 Z"
                fill="#291E43"
                opacity="0.88"
              />
              <ellipse cx="756" cy="200" rx="17" ry="5" fill="#7DD3FC" opacity="0.65" />
              <path
                d="M756 200 Q752 290 758 378 Q760 412 752 432"
                fill="none"
                stroke="#0284C7"
                strokeWidth="24"
                strokeLinecap="round"
                opacity="0.52"
              />
              <path
                d="M756 200 Q752 290 758 378 Q760 412 752 432"
                fill="none"
                stroke="url(#smWater)"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M754 222 Q752 258 755 292"
                fill="none"
                stroke="#E0F2FE"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.62"
              />
              <ellipse cx="752" cy="434" rx="26" ry="7.5" fill="#E0F2FE" opacity="0.55" />
            </g>

            {/* Sparkling Pond tucked inside upper-left valley basin */}
            <ellipse cx="322" cy="208" rx="48" ry="18" fill="#065F46" opacity="0.52" />
            <ellipse cx="322" cy="207" rx="40" ry="14" fill="#0284C7" opacity="0.58" />
            <ellipse cx="322" cy="204" rx="30" ry="9.5" fill="#38BDF8" opacity="0.78" />
            <ellipse cx="312" cy="201" rx="11" ry="3" fill="#E0F2FE" opacity="0.6" />

            {/* Lower-left emerald pond beside finale ascent */}
            <ellipse cx="412" cy="618" rx="42" ry="15" fill="#065F46" opacity="0.45" />
            <ellipse cx="412" cy="616" rx="33" ry="11" fill="#0284C7" opacity="0.55" />
            <ellipse cx="412" cy="614" rx="24" ry="7.5" fill="#38BDF8" opacity="0.72" />

            {/* Golden radial aura centered directly behind Level 20 Capstone Summit */}
            <circle cx="162" cy="684" r="108" fill="url(#smSummitGlow)" />

            {/* Subtle Sunlit Meadow Highlights along curve crests */}
            <ellipse cx="500" cy="96" rx="126" ry="24" fill="#86EFAC" opacity="0.14" />
            <ellipse cx="498" cy="322" rx="118" ry="24" fill="#86EFAC" opacity="0.12" />
            <ellipse cx="500" cy="518" rx="122" ry="24" fill="#86EFAC" opacity="0.12" />
            <ellipse cx="500" cy="698" rx="122" ry="24" fill="#86EFAC" opacity="0.12" />

            {/* Enchanted Castle Citadel perched above Start Ridge */}
            <g transform="translate(42, 24) scale(0.9)">
              <ellipse cx="44" cy="70" rx="44" ry="10" fill="#065F46" opacity="0.5" />
              <rect x="18" y="34" width="52" height="36" fill="#C4B5FD" stroke="#312E81" strokeWidth="1.5" />
              <rect x="10" y="20" width="16" height="50" fill="#DDD6FE" stroke="#312E81" strokeWidth="1.5" />
              <rect x="62" y="20" width="16" height="50" fill="#DDD6FE" stroke="#312E81" strokeWidth="1.5" />
              <rect x="35" y="10" width="18" height="60" fill="#EDE9FE" stroke="#312E81" strokeWidth="1.5" />
              <polygon points="8,22 18,3 28,22" fill="#F59E0B" />
              <polygon points="60,22 70,3 80,22" fill="#F59E0B" />
              <polygon points="32,12 44,-8 56,12" fill="#F43F5E" />
              <path d="M38 70 V56 A6 6 0 0 1 50 56 V70 Z" fill="#312E81" />
              <circle cx="18" cy="36" r="2.6" fill="#FDE68A" />
              <circle cx="70" cy="36" r="2.6" fill="#FDE68A" />
              <line x1="44" y1="-8" x2="44" y2="-20" stroke="#F8FAFC" strokeWidth="1.8" />
              <polygon points="44,-20 58,-15 44,-10" fill="#FBBF24" />
            </g>

            {/* Decorative Pine Trees nestled cleanly in bends */}
            {[
              { x: 230, y: 192, s: 0.68 },
              { x: 412, y: 138, s: 0.62 },
              { x: 590, y: 138, s: 0.66 },
              { x: 912, y: 248, s: 0.72 },
              { x: 590, y: 244, s: 0.64 },
              { x: 422, y: 220, s: 0.6 },
              { x: 224, y: 256, s: 0.66 },
              { x: 96, y: 416, s: 0.74 },
              { x: 256, y: 426, s: 0.64 },
              { x: 422, y: 422, s: 0.68 },
              { x: 582, y: 420, s: 0.62 },
              { x: 906, y: 422, s: 0.72 },
              { x: 92, y: 604, s: 0.72 },
              { x: 252, y: 616, s: 0.62 },
              { x: 588, y: 614, s: 0.68 },
              { x: 758, y: 608, s: 0.64 },
              { x: 918, y: 602, s: 0.72 },
            ].map((t, i) => (
              <g key={i} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
                <ellipse cx="0" cy="18" rx="11" ry="4" fill="#064E3B" opacity="0.45" />
                <rect x="-3" y="9" width="6" height="10" fill="#78350F" />
                <polygon points="0,-16 -14,12 14,12" fill="#065F46" />
                <polygon points="0,-24 -10,0 10,0" fill="#059669" />
              </g>
            ))}

            {/* Winding Stone & Golden Cobblestone S-Curve Road */}
            <path
              d={S_CURVE_PATH_D}
              fill="none"
              stroke="#451A03"
              strokeWidth="42"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.52"
            />
            <path
              d={S_CURVE_PATH_D}
              fill="none"
              stroke="#C9A77C"
              strokeWidth="30"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.88"
            />
            <path
              d={S_CURVE_PATH_D}
              fill="none"
              stroke="#EAD3AB"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.72"
            />
            <path
              d={S_CURVE_PATH_D}
              fill="none"
              stroke="#FEF08A"
              strokeWidth="4.5"
              strokeDasharray="10 12"
              strokeLinecap="round"
              filter="url(#smPathGlow)"
              opacity="0.98"
            />

            {/* Arched Wooden Bridge spanning the waterfall between Level 6 & 7 */}
            <g transform="translate(756, 338) rotate(-14)">
              <rect x="-24" y="-13" width="48" height="26" rx="4" fill="#92400E" stroke="#451A03" strokeWidth="1.8" />
              <line x1="-14" y1="-13" x2="-14" y2="13" stroke="#451A03" strokeWidth="1.5" />
              <line x1="-4" y1="-13" x2="-4" y2="13" stroke="#451A03" strokeWidth="1.5" />
              <line x1="6" y1="-13" x2="6" y2="13" stroke="#451A03" strokeWidth="1.5" />
              <line x1="16" y1="-13" x2="16" y2="13" stroke="#451A03" strokeWidth="1.5" />
              <path d="M-26 -14 Q0 -20 26 -14" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M-26 14 Q0 20 26 14" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
            </g>

            {/* Bottom-Right Wooden Signpost (clear below Level 16 plaque) */}
            <g transform="translate(838, 768)">
              <ellipse cx="66" cy="94" rx="46" ry="10" fill="#064E3B" opacity="0.72" />
              <rect x="60" y="64" width="12" height="32" rx="2" fill="#4A2D18" stroke="#2D1B0E" strokeWidth="1" />
              <rect
                x="0"
                y="0"
                width="132"
                height="70"
                rx="10"
                fill="#7C4A22"
                stroke="#F59E0B"
                strokeWidth="2.5"
              />
              <rect
                x="5"
                y="5"
                width="122"
                height="60"
                rx="6"
                fill="none"
                stroke="#9A5B2A"
                strokeWidth="1"
              />
              <text
                x="66"
                y="23"
                textAnchor="middle"
                fill="#FEF3C7"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="11"
                fontWeight="700"
              >
                Complete all {TOTAL_LEVELS}
              </text>
              <text
                x="66"
                y="39"
                textAnchor="middle"
                fill="#FEF3C7"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="11"
                fontWeight="700"
              >
                levels to become a
              </text>
              <text
                x="66"
                y="56"
                textAnchor="middle"
                fill="#FCD34D"
                fontFamily="Bricolage Grotesque, sans-serif"
                fontSize="12.5"
                fontWeight="700"
              >
                C Champion!
              </text>
              <g transform="translate(119, 60)">
                <polygon
                  points="0,-11 10,-6 10,5 0,11 -10,5 -10,-6"
                  fill="#F59E0B"
                  stroke="#451A03"
                  strokeWidth="1.5"
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill="#0B1121"
                  fontFamily="Bricolage Grotesque, sans-serif"
                  fontSize="11"
                  fontWeight="800"
                >
                  C
                </text>
              </g>
            </g>

            {/* Lower Cloud Sea framing floating island */}
            <g fill="#C7D2FE" opacity="0.24">
              <ellipse cx="105" cy="862" rx="112" ry="24" />
              <ellipse cx="340" cy="872" rx="126" ry="22" />
              <ellipse cx="600" cy="874" rx="134" ry="22" />
              <ellipse cx="860" cy="864" rx="118" ry="26" />
            </g>
          </svg>

          {/* Interactive 20 Level Medallions anchored dead-center on the S-curve road */}
          {ROADMAP_LEVELS.map((level) => {
            const pos = MAP_NODE_POSITIONS[level.number];
            const state = getNodeState(
              level,
              level1Completed,
              level2Completed,
              level3Completed,
              level4Completed,
              level5Completed,
              level6Completed,
              level7Completed
            );
            const isSelected = level.number === selectedLevelNumber;
            const isFinale = level.number === TOTAL_LEVELS;

            return (
              <button
                key={level.number}
                type="button"
                onClick={() => onSelectLevel(level.number)}
                onDoubleClick={() => {
                  if (level.number === 1) onPlayLevel1();
                  if (level.number === 2 && level1Completed) onPlayLevel2();
                  if (level.number === 3 && level1Completed && level2Completed) onPlayLevel3();
                  if (level.number === 4 && level1Completed && level2Completed && level3Completed) {
                    onPlayLevel4();
                  }
                  if (
                    level.number === 5 &&
                    level1Completed &&
                    level2Completed &&
                    level3Completed &&
                    level4Completed
                  ) {
                    onPlayLevel5();
                  }
                  if (
                    level.number === 6 &&
                    level1Completed &&
                    level2Completed &&
                    level3Completed &&
                    level4Completed &&
                    level5Completed
                  ) {
                    onPlayLevel6();
                  }
                  if (
                    level.number === 7 &&
                    level1Completed &&
                    level2Completed &&
                    level3Completed &&
                    level4Completed &&
                    level5Completed &&
                    level6Completed
                  ) {
                    onPlayLevel7();
                  }
                }}
                style={{
                  left: `${(pos.x / MAP_W) * 100}%`,
                  top: `${(pos.y / MAP_H) * 100}%`,
                }}
                aria-label={`Level ${level.number}: ${level.title} (${state})`}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
              >
                {/* Bouncing Arrow Pointer over Active Level */}
                {state === 'active' && (
                  <span
                    aria-hidden="true"
                    className="animate-cq-float-slow pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 text-amber-300 drop-shadow-[0_2px_8px_rgba(245,158,11,0.95)]"
                  >
                    <svg width="24" height="18" viewBox="0 0 24 18" fill="currentColor">
                      <path d="M12 18L1 4h7V0h8v4h7L12 18z" />
                    </svg>
                  </span>
                )}

                {/* Golden Crown over Level 20 Capstone */}
                {isFinale && (
                  <span
                    aria-hidden="true"
                    className="animate-cq-float-slow pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 text-amber-300 drop-shadow-[0_2px_10px_rgba(251,191,36,0.95)]"
                  >
                    <Crown className="h-8 w-8 fill-amber-400" />
                  </span>
                )}

                {/* Active Halo Ring */}
                {state === 'active' && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-full border-2 border-amber-300/70 shadow-[0_0_26px_rgba(251,191,36,0.85)]"
                  />
                )}

                {/* Main Medallion */}
                <span
                  className={`relative flex h-11 w-11 items-center justify-center rounded-full border-[3px] font-display text-sm font-bold transition-transform duration-200 group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-amber-300/70 lg:h-12 lg:w-12 lg:text-base ${
                    isFinale
                      ? 'border-amber-200 bg-gradient-to-b from-amber-400 via-amber-500 to-orange-700 text-white shadow-[0_0_32px_rgba(245,158,11,0.8)]'
                      : state === 'active'
                        ? 'border-amber-100 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 text-slate-950 shadow-[0_0_34px_rgba(251,191,36,0.92)]'
                        : state === 'completed'
                          ? 'border-emerald-200 bg-gradient-to-b from-emerald-400 to-emerald-700 text-white shadow-[0_0_24px_rgba(16,185,129,0.7)]'
                          : state === 'unlocked-next'
                            ? 'border-sky-300 bg-gradient-to-b from-sky-400 to-blue-700 text-white shadow-[0_0_24px_rgba(56,189,248,0.65)]'
                            : 'border-slate-300/75 bg-gradient-to-b from-slate-600 to-slate-800 text-slate-100 shadow-[0_6px_14px_rgba(0,0,0,0.6)]'
                  } ${isSelected ? 'scale-110 ring-4 ring-white/85' : ''}`}
                >
                  <span className="font-mono tabular-nums leading-none">
                    {level.number}
                  </span>

                  {/* Corner State Glyph */}
                  {state === 'completed' && (
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#0D1A3B] bg-emerald-400 text-slate-950">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                  )}
                  {state === 'locked' && !isFinale && (
                    <span className="absolute -top-2.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border border-slate-300/80 bg-slate-900 text-slate-200 shadow-sm">
                      <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  )}
                </span>

                {/* Compact Level Label Plaque beneath medallion */}
                <span
                  className={`pointer-events-none absolute left-1/2 top-full mt-1.5 w-[108px] -translate-x-1/2 rounded-md border px-1.5 py-0.5 text-center text-[9.5px] font-semibold leading-tight shadow-md lg:w-[126px] lg:px-2 lg:text-[10.5px] ${
                    state === 'active'
                      ? 'border-amber-300/80 bg-[#0B1121]/95 text-amber-200'
                      : state === 'completed'
                        ? 'border-emerald-400/70 bg-[#0B1121]/95 text-emerald-200'
                        : isFinale
                          ? 'border-amber-400/70 bg-[#0B1121]/95 text-amber-200'
                          : 'border-slate-500/50 bg-[#0B1121]/92 text-slate-100'
                  }`}
                >
                  {getShortLabel(level)}
                </span>
              </button>
            );
          })}

          {/* Special Mission Bridge Node (ATM Simulator) right on the Bridge between Level 6 & 7 */}
          <button
            type="button"
            onClick={() => onSelectLevel(0)}
            onDoubleClick={() => {
              if (atmUnlocked) onPlayAtmMission();
            }}
            style={{
              left: `${(756 / MAP_W) * 100}%`,
              top: `${(336 / MAP_H) * 100}%`,
            }}
            aria-label={`Special Mission: ATM Simulator (${atmCompleted ? 'completed' : atmUnlocked ? 'unlocked' : 'locked'})`}
            className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
          >
            <span
              className={`pointer-events-none absolute bottom-full left-1/2 mb-3.5 whitespace-nowrap -translate-x-1/2 rounded-md border px-2 py-0.5 text-center text-[9.5px] font-bold leading-tight shadow-md ${
                atmCompleted
                  ? 'border-emerald-400/70 bg-[#0B1121]/95 text-emerald-200'
                  : atmUnlocked
                    ? 'border-sky-300/85 bg-[#0B1121]/95 text-sky-200'
                    : 'border-slate-500/50 bg-[#0B1121]/92 text-slate-200'
              }`}
            >
              ATM Bridge ★
            </span>
            {atmUnlocked && !atmCompleted && (
              <span
                aria-hidden="true"
                className="animate-cq-float-slow pointer-events-none absolute bottom-full left-1/2 mb-10 -translate-x-1/2 text-sky-300 drop-shadow-[0_2px_8px_rgba(56,189,248,0.95)]"
              >
                <Sparkles className="h-4.5 w-4.5" />
              </span>
            )}
            <span
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl border-2 transition-transform duration-200 group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-sky-300/70 lg:h-11 lg:w-11 ${
                atmCompleted
                  ? 'border-emerald-200 bg-gradient-to-b from-emerald-400 to-emerald-700 text-white shadow-[0_0_24px_rgba(16,185,129,0.75)]'
                  : atmUnlocked
                    ? 'border-sky-200 bg-gradient-to-br from-sky-400 via-blue-500 to-violet-600 text-white shadow-[0_0_26px_rgba(56,189,248,0.9)]'
                    : 'border-slate-300/70 bg-gradient-to-b from-slate-700 to-slate-900 text-slate-300 shadow-[0_6px_14px_rgba(0,0,0,0.65)]'
              } ${isAtmSelected ? 'scale-110 ring-4 ring-white/85' : ''}`}
            >
              <Landmark className="h-5 w-5" aria-hidden="true" />
              {atmCompleted ? (
                <span className="absolute -right-1.5 -top-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full border-2 border-[#0D1A3B] bg-emerald-400 text-slate-950">
                  <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                </span>
              ) : !atmUnlocked ? (
                <span className="absolute -top-2.5 left-1/2 flex h-4.5 w-4.5 -translate-x-1/2 items-center justify-center rounded-full border border-slate-300/80 bg-slate-900 text-slate-200">
                  <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                </span>
              ) : null}
            </span>
          </button>
        </div>
      </div>

      {/* ================================================================= */}
      {/* MOBILE — Winding Vertical S-Curve Adventure Trail (20 Levels)     */}
      {/* ================================================================= */}
      <div className="overflow-hidden rounded-2xl border border-indigo-300/25 bg-gradient-to-b from-[#13265A] via-[#1B3A75] to-[#0E1E44] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] md:hidden">
        <div
          className="relative mx-auto w-full max-w-[360px] select-none"
          style={{ aspectRatio: `360 / ${MOBILE_CANVAS_H}` }}
        >
          <svg
            viewBox={`0 0 360 ${MOBILE_CANVAS_H}`}
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <filter id="mobPathGlow" x="-20%" y="-5%" width="140%" height="110%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Continuous lush emerald terrain ribbon wrapping the S-curve */}
            <path
              d={MOBILE_S_PATH_D}
              fill="none"
              stroke="#065F46"
              strokeWidth="128"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.55"
            />
            <path
              d={MOBILE_S_PATH_D}
              fill="none"
              stroke="#10B981"
              strokeWidth="102"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.42"
            />

            {/* Winding dirt road + glowing dashed S-trail */}
            <path
              d={MOBILE_S_PATH_D}
              fill="none"
              stroke="#451A03"
              strokeWidth="36"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.5"
            />
            <path
              d={MOBILE_S_PATH_D}
              fill="none"
              stroke="#D6BC96"
              strokeWidth="24"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.72"
            />
            <path
              d={MOBILE_S_PATH_D}
              fill="none"
              stroke="#FEF08A"
              strokeWidth="4"
              strokeDasharray="9 11"
              strokeLinecap="round"
              filter="url(#mobPathGlow)"
            />
          </svg>

          {ROADMAP_LEVELS.map((level, i) => {
            const pos = getMobileNodePos(i);
            const state = getNodeState(
              level,
              level1Completed,
              level2Completed,
              level3Completed,
              level4Completed,
              level5Completed,
              level6Completed,
              level7Completed
            );
            const isSelected = level.number === selectedLevelNumber;
            const isFinale = level.number === TOTAL_LEVELS;

            return (
              <div
                key={level.number}
                style={{
                  left: `${(pos.x / 360) * 100}%`,
                  top: `${(pos.y / MOBILE_CANVAS_H) * 100}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  onClick={() => onSelectLevel(level.number)}
                  aria-label={`Level ${level.number}: ${level.title} (${state})`}
                  className="relative flex items-center justify-center focus-visible:outline-none"
                >
                  {state === 'active' && (
                    <span
                      aria-hidden="true"
                      className="animate-cq-float-slow pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 text-amber-300"
                    >
                      <svg width="20" height="15" viewBox="0 0 24 18" fill="currentColor">
                        <path d="M12 18L1 4h7V0h8v4h7L12 18z" />
                      </svg>
                    </span>
                  )}
                  {isFinale && (
                    <span
                      aria-hidden="true"
                      className="animate-cq-float-slow pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 text-amber-300"
                    >
                      <Crown className="h-6 w-6 fill-amber-400" />
                    </span>
                  )}

                  <span
                    className={`relative flex h-12 w-12 items-center justify-center rounded-full border-[3px] font-mono text-base font-bold tabular-nums shadow-lg transition-transform ${
                      isFinale
                        ? 'border-amber-200 bg-gradient-to-b from-amber-400 to-orange-700 text-white'
                        : state === 'active'
                          ? 'border-amber-100 bg-gradient-to-b from-amber-300 to-amber-600 text-slate-950 shadow-[0_0_24px_rgba(251,191,36,0.8)]'
                          : state === 'completed'
                            ? 'border-emerald-200 bg-gradient-to-b from-emerald-400 to-emerald-700 text-white'
                            : 'border-slate-300/70 bg-gradient-to-b from-slate-600 to-slate-800 text-slate-100'
                    } ${isSelected ? 'scale-110 ring-4 ring-white/85' : ''}`}
                  >
                    {state === 'completed' ? (
                      <Check className="h-5 w-5 stroke-[3]" aria-hidden="true" />
                    ) : (
                      level.number
                    )}
                    {state === 'locked' && !isFinale && (
                      <span className="absolute -top-2 left-1/2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-slate-300/80 bg-slate-900 text-slate-200">
                        <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                    )}
                  </span>

                  {/* Label plaque floating beside node toward open interior */}
                  <span
                    className={`pointer-events-none absolute top-1/2 w-[118px] -translate-y-1/2 rounded-lg border px-2 py-1 text-[10.5px] font-semibold leading-tight shadow-md ${
                      pos.side === 'right' ? 'left-full ml-2.5 text-left' : 'right-full mr-2.5 text-right'
                    } ${
                      state === 'active'
                        ? 'border-amber-300/80 bg-[#0B1121]/95 text-amber-200'
                        : isFinale
                          ? 'border-amber-400/70 bg-[#0B1121]/95 text-amber-200'
                          : 'border-slate-400/40 bg-[#0B1121]/92 text-slate-100'
                    }`}
                  >
                    {getShortLabel(level)}
                  </span>
                </button>
              </div>
            );
          })}

          {/* Mobile Special Mission ATM Bridge Pill placed cleanly between Level 6 & 7 */}
          {(() => {
            const p6 = getMobileNodePos(5);
            const p7 = getMobileNodePos(6);
            const bx = (p6.x + p7.x) / 2;
            const by = (p6.y + p7.y) / 2;
            return (
              <div
                style={{
                  left: `${(bx / 360) * 100}%`,
                  top: `${(by / MOBILE_CANVAS_H) * 100}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  onClick={() => onSelectLevel(0)}
                  aria-label={`Special Mission: ATM Simulator (${atmCompleted ? 'completed' : atmUnlocked ? 'unlocked' : 'locked'})`}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border-2 px-2.5 py-1.5 text-[10px] font-bold shadow-lg transition-transform ${
                    atmCompleted
                      ? 'border-emerald-200 bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                      : atmUnlocked
                        ? 'border-sky-200 bg-gradient-to-r from-sky-500 to-violet-600 text-white shadow-[0_0_20px_rgba(56,189,248,0.7)]'
                        : 'border-slate-400/60 bg-slate-800/95 text-slate-300'
                  } ${isAtmSelected ? 'scale-105 ring-4 ring-white/85' : ''}`}
                >
                  {atmCompleted ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : atmUnlocked ? (
                    <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Lock className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span>ATM Mission ★</span>
                </button>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Selected Level / Special Mission Inspector Card */}
      {isAtmSelected ? (
        <div className="flex flex-col gap-5 rounded-2xl border border-sky-400/45 bg-gradient-to-br from-[#132554] via-[#131C42] to-[#0C152B] p-5 shadow-[0_18px_50px_-20px_rgba(56,189,248,0.35)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wide text-violet-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Special Mission · Bridge L6 → L7
              </span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-300">
                {ATM_MISSION_META.difficultyLabel} · {ATM_MISSION_META.estimatedMinutes} min
              </span>
              <span className="text-slate-500">·</span>
              <span className="font-mono tabular-nums text-emerald-300">
                +{ATM_MISSION_META.totalXp} XP
              </span>
            </div>

            <h3 className="font-display mt-1.5 text-xl font-bold text-white sm:text-2xl">
              {ATM_MISSION_META.title}
            </h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-300">
              {ATM_MISSION_META.story}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-sky-200/90">
              <span>• PIN Verification (30 XP)</span>
              <span>• ATM Operations (50 XP)</span>
              <span>• Smart ATM Validation (70 XP)</span>
              <span>• {atmChallengesSolved}/3 Completed</span>
            </div>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Badge Reward: ATM Master (+25 bonus coins)</span>
            </p>
          </div>

          <div className="shrink-0">
            {atmUnlocked ? (
              <button
                type="button"
                onClick={onPlayAtmMission}
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-violet-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>{atmCompleted ? 'Replay ATM Mission' : 'Enter ATM Mission'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-slate-400">
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>Locked · Complete Level 6 &amp; Boss first</span>
              </span>
            )}
          </div>
        </div>
      ) : (
      <div className="cq-panel-featured flex flex-col gap-5 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono font-semibold tabular-nums text-amber-300">
              Level {selectedLevel.number}
            </span>
            <span className="text-slate-500">·</span>
            <span className="text-slate-300">
              {selectedLevel.difficulty} · {selectedLevel.estimatedMinutes} min
            </span>
            <span className="text-slate-500">·</span>
            <span className="font-mono tabular-nums text-emerald-300">
              +{selectedLevel.xpReward} XP
            </span>
          </div>

          <h3 className="font-display mt-1.5 text-xl font-bold text-white sm:text-2xl">
            {selectedLevel.title}
          </h3>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-300">
            {selectedLevel.subtitle}
          </p>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
            {selectedLevel.topics.slice(0, 4).map((topic) => (
              <span key={topic}>• {topic}</span>
            ))}
          </div>

          {selectedLevel.specialChallenge && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Special Challenge: {selectedLevel.specialChallenge}</span>
            </p>
          )}
        </div>

        <div className="shrink-0">
          {selectedLevel.number === 1 ? (
            <button
              type="button"
              onClick={onPlayLevel1}
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5 hover:bg-amber-400 sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{level1Completed ? 'Replay Level 1' : 'Enter Level 1'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : selectedLevel.number === 2 && level1Completed ? (
            <button
              type="button"
              onClick={onPlayLevel2}
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5 hover:bg-amber-400 sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{level2Completed ? 'Replay Level 2' : 'Enter Level 2'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : selectedLevel.number === 2 ? (
            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-slate-400">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Locked · Complete Level 1 first</span>
            </span>
          ) : selectedLevel.number === 3 && level1Completed && level2Completed ? (
            <button
              type="button"
              onClick={onPlayLevel3}
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5 hover:bg-amber-400 sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{level3Completed ? 'Replay Level 3' : 'Enter Level 3'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : selectedLevel.number === 3 ? (
            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-slate-400">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Locked · Complete Level 2 first</span>
            </span>
          ) : selectedLevel.number === 4 && level1Completed && level2Completed && level3Completed ? (
            <button
              type="button"
              onClick={onPlayLevel4}
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5 hover:bg-amber-400 sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{level4Completed ? 'Replay Level 4' : 'Enter Level 4'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : selectedLevel.number === 4 ? (
            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-slate-400">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Locked · Complete Level 3 first</span>
            </span>
          ) : selectedLevel.number === 5 &&
            level1Completed &&
            level2Completed &&
            level3Completed &&
            level4Completed ? (
            <button
              type="button"
              onClick={onPlayLevel5}
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5 hover:bg-amber-400 sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{level5Completed ? 'Replay Level 5' : 'Enter Level 5'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : selectedLevel.number === 5 ? (
            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-slate-400">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Locked · Complete Level 4 first</span>
            </span>
          ) : selectedLevel.number === 6 &&
            level1Completed &&
            level2Completed &&
            level3Completed &&
            level4Completed &&
            level5Completed ? (
            <button
              type="button"
              onClick={onPlayLevel6}
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5 hover:bg-amber-400 sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{level6Completed ? 'Replay Level 6' : 'Enter Level 6'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : selectedLevel.number === 6 ? (
            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-slate-400">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Locked · Complete Level 5 first</span>
            </span>
          ) : selectedLevel.number === 7 &&
            level1Completed &&
            level2Completed &&
            level3Completed &&
            level4Completed &&
            level5Completed &&
            level6Completed ? (
            <button
              type="button"
              onClick={onPlayLevel7}
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5 hover:bg-amber-400 sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{level7Completed ? 'Replay Level 7' : 'Enter Level 7'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : selectedLevel.number === 7 ? (
            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-slate-400">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Locked · Complete Level 6 first</span>
            </span>
          ) : selectedState === 'unlocked-next' ? (
            <span className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/15 px-5 py-3 text-sm font-semibold text-sky-200">
              <span>Unlocked · Content Coming Soon</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-slate-400">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Locked</span>
            </span>
          )}
        </div>
      </div>
      )}
    </section>
  );
}
