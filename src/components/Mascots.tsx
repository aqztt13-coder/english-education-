import React, { useId } from 'react';
import type { PictureIllustrationId } from '../data/lessonsData';
import type { StickerIllustrationId } from '../data/curriculum';

export type MascotType = 'fox' | 'owl' | 'lion' | 'bunny' | 'bear' | 'chick' | 'squirrel' | 'emma';

const OUTLINE = '#4A3B32';

interface SvgProps {
  className?: string;
}

/**
 * 1. BearAndBunnyHero:
 * Friendly brown bear wearing sage-green overalls holding an open book,
 * standing next to a cute white bunny with pink inner ears waving hello,
 * set against soft pastel hills and tiny floating stars.
 */
export const BearAndBunnyHero: React.FC<SvgProps> = ({
  className = 'w-full h-auto block',
}) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 440 160"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      role="img"
      aria-label="Friendly bear in sage overalls holding an open book next to a waving bunny in pastel hills"
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E2F2FD" />
          <stop offset="100%" stopColor="#FAF8F5" />
        </linearGradient>
        <linearGradient id={`${uid}-hill-back`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D4ECD9" />
          <stop offset="100%" stopColor="#B8DFC4" />
        </linearGradient>
        <linearGradient id={`${uid}-hill-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9ED4AF" />
          <stop offset="100%" stopColor="#7DBE93" />
        </linearGradient>
        <linearGradient id={`${uid}-bear`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BC8458" />
          <stop offset="100%" stopColor="#9C6842" />
        </linearGradient>
        <linearGradient id={`${uid}-overalls`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#65A37B" />
          <stop offset="100%" stopColor="#42815A" />
        </linearGradient>
        <radialGradient id={`${uid}-sun`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE89C" />
          <stop offset="100%" stopColor="#F7C948" />
        </radialGradient>
      </defs>

      {/* Sky Backdrop */}
      <rect width="440" height="160" fill={`url(#${uid}-sky)`} />

      {/* Sun & Clouds */}
      <circle cx="386" cy="34" r="19" fill={`url(#${uid}-sun)`} />
      <g fill="#FFFFFF" opacity="0.92">
        <circle cx="62" cy="32" r="11" />
        <circle cx="77" cy="27" r="15" />
        <circle cx="93" cy="33" r="10" />
        <circle cx="292" cy="28" r="9" />
        <circle cx="306" cy="25" r="12" />
        <circle cx="320" cy="30" r="8" />
      </g>

      {/* Floating Twinkling Stars */}
      <g className="animate-mascot-twinkle">
        <polygon
          points="36,58 38.5,63 44,63.5 39.8,67 41,72.5 36,69.5 31,72.5 32.2,67 28,63.5 33.5,63"
          fill="#F7C948"
          stroke={OUTLINE}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
      <g className="animate-mascot-twinkle" style={{ animationDelay: '0.8s' }}>
        <polygon
          points="192,28 194,32 198.5,32.5 195,35.5 196,40 192,37.5 188,40 189,35.5 185.5,32.5 190,32"
          fill="#F7C948"
          stroke={OUTLINE}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </g>
      <g className="animate-mascot-twinkle" style={{ animationDelay: '1.4s' }}>
        <polygon
          points="396,74 398,78 402.5,78.5 399,81.5 400,86 396,83.5 392,86 393,81.5 389.5,78.5 394,78"
          fill="#FFE8E1"
          stroke={OUTLINE}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </g>

      {/* Soft Pastel Rolling Hills */}
      <path d="M0 112 Q115 78 230 108 T440 100 L440 160 L0 160 Z" fill={`url(#${uid}-hill-back)`} />
      <path d="M0 126 Q155 102 295 124 T440 116 L440 160 L0 160 Z" fill={`url(#${uid}-hill-front)`} />

      {/* Pastel Woodland Tree */}
      <rect x="34" y="76" width="11" height="44" rx="5" fill="#9C6B49" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="39" cy="64" r="22" fill="#42815A" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="27" cy="73" r="14" fill="#65A37B" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="51" cy="73" r="14" fill="#65A37B" stroke={OUTLINE} strokeWidth="2" />

      {/* Friendly Brown Bear in Sage-Green Overalls holding an Open Book */}
      <g transform="translate(122, 34)">
        <g className="animate-mascot-bounce">
        {/* Bear Ears */}
        <circle cx="22" cy="20" r="10" fill={`url(#${uid}-bear)`} stroke={OUTLINE} strokeWidth="2.2" />
        <circle cx="22" cy="20" r="5" fill="#F2CFAF" />
        <circle cx="62" cy="20" r="10" fill={`url(#${uid}-bear)`} stroke={OUTLINE} strokeWidth="2.2" />
        <circle cx="62" cy="20" r="5" fill="#F2CFAF" />

        {/* Bear Torso & Arms */}
        <path
          d="M18 68 C16 54, 68 54, 66 68 L68 106 C68 112, 16 112, 16 106 Z"
          fill={`url(#${uid}-bear)`}
          stroke={OUTLINE}
          strokeWidth="2.2"
        />

        {/* Sage-Green Overalls */}
        <path
          d="M21 72 L63 72 L65 107 C65 112, 19 112, 19 107 Z"
          fill={`url(#${uid}-overalls)`}
          stroke={OUTLINE}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Overall Straps & Buttons */}
        <rect x="25" y="61" width="7" height="15" rx="3" fill="#42815A" stroke={OUTLINE} strokeWidth="1.8" />
        <rect x="52" y="61" width="7" height="15" rx="3" fill="#42815A" stroke={OUTLINE} strokeWidth="1.8" />
        <circle cx="28.5" cy="74" r="2.2" fill="#F7C948" stroke={OUTLINE} strokeWidth="1" />
        <circle cx="55.5" cy="74" r="2.2" fill="#F7C948" stroke={OUTLINE} strokeWidth="1" />
        {/* Overall Pocket */}
        <path d="M33 84 L51 84 L51 94 Q42 99 33 94 Z" fill="#E1F2E7" stroke={OUTLINE} strokeWidth="1.6" />

        {/* Bear Head */}
        <circle cx="42" cy="39" r="25" fill={`url(#${uid}-bear)`} stroke={OUTLINE} strokeWidth="2.2" />
        {/* Muzzle */}
        <ellipse cx="42" cy="46" rx="12" ry="9" fill="#F7E1CA" stroke={OUTLINE} strokeWidth="1.6" />
        {/* Cheeks */}
        <circle cx="25" cy="43" r="3.6" fill="#FE947A" opacity="0.65" />
        <circle cx="59" cy="43" r="3.6" fill="#FE947A" opacity="0.65" />
        {/* Blinking Eyes */}
        <g className="animate-mascot-blink">
          <circle cx="32" cy="36" r="2.8" fill={OUTLINE} />
          <circle cx="52" cy="36" r="2.8" fill={OUTLINE} />
          <circle cx="33" cy="35" r="1" fill="#FFFFFF" />
          <circle cx="53" cy="35" r="1" fill="#FFFFFF" />
        </g>
        {/* Nose & Happy Smile */}
        <ellipse cx="42" cy="43" rx="4.2" ry="3" fill={OUTLINE} />
        <path d="M37 49 Q42 53 47 49" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />

        {/* Bear Paws Holding Open Storybook */}
        <ellipse cx="16" cy="84" rx="7" ry="6" fill={`url(#${uid}-bear)`} stroke={OUTLINE} strokeWidth="2" />
        <ellipse cx="68" cy="84" rx="7" ry="6" fill={`url(#${uid}-bear)`} stroke={OUTLINE} strokeWidth="2" />

        {/* Open Storybook */}
        <g transform="translate(15, 76)">
          <path
            d="M2 6 Q16 0 28 6 L28 29 Q16 23 2 29 Z"
            fill="#FFFFFF"
            stroke={OUTLINE}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M28 6 Q40 0 54 6 L54 29 Q40 23 28 29 Z"
            fill="#FFFDF5"
            stroke={OUTLINE}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <text x="15" y="19" textAnchor="middle" fill="#286743" fontSize="9.5" fontWeight="700" fontFamily="Boogaloo, sans-serif">
            ABC
          </text>
          <text x="41" y="19" textAnchor="middle" fill="#00628D" fontSize="9.5" fontWeight="700" fontFamily="Space Mono, monospace">
            123
          </text>
        </g>
        </g>
      </g>

      {/* Cute White Bunny with Pink Inner Ears Waving Hello */}
      <g transform="translate(242, 40)">
        <g className="animate-mascot-bounce" style={{ animationDelay: '0.4s' }}>
        {/* Long Bunny Ears */}
        <ellipse cx="26" cy="20" rx="7" ry="18" transform="rotate(-9 26 20)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
        <ellipse cx="26" cy="21" rx="3.4" ry="12" transform="rotate(-9 26 21)" fill="#FFB4B8" />
        <ellipse cx="46" cy="20" rx="7" ry="18" transform="rotate(9 46 20)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
        <ellipse cx="46" cy="21" rx="3.4" ry="12" transform="rotate(9 46 21)" fill="#FFB4B8" />

        {/* Bunny Body */}
        <ellipse cx="36" cy="84" rx="19" ry="20" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
        <ellipse cx="36" cy="86" rx="11" ry="13" fill="#FFF4CC" opacity="0.65" />

        {/* Left Arm */}
        <ellipse cx="17" cy="80" rx="6" ry="9" transform="rotate(20 17 80)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />

        {/* Waving Right Paw */}
        <g className="animate-mascot-wave">
          <ellipse cx="57" cy="68" rx="6" ry="11" transform="rotate(35 57 68)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="62" cy="60" r="2.2" fill="#FFB4B8" />
        </g>

        {/* Bunny Head */}
        <ellipse cx="36" cy="51" rx="22" ry="18" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
        {/* Cheeks */}
        <circle cx="21" cy="54" r="3.6" fill="#FFB4B8" opacity="0.8" />
        <circle cx="51" cy="54" r="3.6" fill="#FFB4B8" opacity="0.8" />
        {/* Blinking Eyes */}
        <g className="animate-mascot-blink" style={{ animationDelay: '1.1s' }}>
          <circle cx="28" cy="48" r="2.6" fill={OUTLINE} />
          <circle cx="44" cy="48" r="2.6" fill={OUTLINE} />
          <circle cx="29" cy="47" r="0.9" fill="#FFFFFF" />
          <circle cx="45" cy="47" r="0.9" fill="#FFFFFF" />
        </g>
        {/* Nose & Smile */}
        <polygon points="33,53 39,53 36,56.5" fill="#FE947A" stroke={OUTLINE} strokeWidth="1" strokeLinejoin="round" />
        <path d="M31.5 58 Q36 62 40.5 58" fill="none" stroke={OUTLINE} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      </g>

      {/* Meadow Flowers */}
      <g>
        <circle cx="76" cy="134" r="4.5" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.3" />
        <circle cx="358" cy="136" r="4.5" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.3" />
        <circle cx="380" cy="142" r="3.5" fill="#FFF4CC" stroke={OUTLINE} strokeWidth="1.2" />
      </g>
    </svg>
  );
};

/**
 * 2. CelebratingFox:
 * Cheerful orange fox wearing a small striped party hat,
 * raising both paws in celebration with tiny floating confetti stars around it.
 */
export const CelebratingFox: React.FC<SvgProps> = ({ className = 'w-16 h-16' }) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 110 110"
      className={className}
      role="img"
      aria-label="Celebrating orange fox in a striped party hat"
    >
      <defs>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4CC" />
          <stop offset="100%" stopColor="#FFE8E1" />
        </radialGradient>
        <linearGradient id={`${uid}-fox`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F58556" />
          <stop offset="100%" stopColor="#DE6236" />
        </linearGradient>
      </defs>

      <circle cx="55" cy="55" r="52" fill={`url(#${uid}-bg)`} stroke={OUTLINE} strokeWidth="2.2" />

      {/* Tiny Floating Confetti Stars */}
      <g className="animate-mascot-twinkle">
        <polygon
          points="19,32 21,36 25.5,36.5 22,39.5 23,44 19,41.5 15,44 16,39.5 12.5,36.5 17,36"
          fill="#F7C948"
          stroke={OUTLINE}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
      <g className="animate-mascot-twinkle" style={{ animationDelay: '0.6s' }}>
        <polygon
          points="91,30 93,34 97.5,34.5 94,37.5 95,42 91,39.5 87,42 88,37.5 84.5,34.5 89,34"
          fill="#68B3E5"
          stroke={OUTLINE}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
      <circle cx="24" cy="70" r="3" fill="#42815A" />
      <circle cx="88" cy="68" r="3" fill="#FE947A" />

      <g className="animate-mascot-bounce">
        {/* Fluffy Tail */}
        <path
          d="M71 84 Q95 76 90 58 Q80 62 69 75 Z"
          fill={`url(#${uid}-fox)`}
          stroke={OUTLINE}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M84 65 Q91 60 89 69 Q84 71 81 69 Z" fill="#FFFFFF" />

        {/* Raised Celebration Paws */}
        <g className="animate-mascot-wave">
          <ellipse cx="26" cy="56" rx="6.5" ry="12" transform="rotate(-35 26 56)" fill={`url(#${uid}-fox)`} stroke={OUTLINE} strokeWidth="2.2" />
          <circle cx="20" cy="48" r="4" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.6" />
        </g>
        <g className="animate-mascot-wave" style={{ animationDelay: '0.3s' }}>
          <ellipse cx="84" cy="56" rx="6.5" ry="12" transform="rotate(35 84 56)" fill={`url(#${uid}-fox)`} stroke={OUTLINE} strokeWidth="2.2" />
          <circle cx="90" cy="48" r="4" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.6" />
        </g>

        {/* Fox Body */}
        <path
          d="M36 69 L74 69 L77 92 C77 98, 33 98, 33 92 Z"
          fill={`url(#${uid}-fox)`}
          stroke={OUTLINE}
          strokeWidth="2.2"
        />
        <ellipse cx="55" cy="83" rx="11" ry="11" fill="#FFFFFF" />

        {/* Fox Ears */}
        <polygon points="31,42 34,20 48,34" fill={`url(#${uid}-fox)`} stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="35,38 37,26 44,34" fill="#FFE8E1" />
        <polygon points="79,42 76,20 62,34" fill={`url(#${uid}-fox)`} stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="75,38 73,26 66,34" fill="#FFE8E1" />

        {/* Striped Party Hat */}
        <g transform="translate(45, 9)">
          <polygon points="10,0 22,22 -2,22" fill="#68B3E5" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
          <line x1="6" y1="8" x2="14" y2="8" stroke="#F7C948" strokeWidth="3" strokeLinecap="round" />
          <line x1="2" y1="15" x2="18" y2="15" stroke="#FE947A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="10" cy="0" r="4" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.5" />
        </g>

        {/* Fox Head */}
        <ellipse cx="55" cy="52" rx="24" ry="19" fill={`url(#${uid}-fox)`} stroke={OUTLINE} strokeWidth="2.2" />
        <path
          d="M32 54 Q43 49 55 64 Q67 49 78 54 Q72 71 55 71 Q38 71 32 54 Z"
          fill="#FFFFFF"
        />
        {/* Happy Cheeks */}
        <circle cx="38" cy="57" r="3.4" fill="#FE947A" opacity="0.7" />
        <circle cx="72" cy="57" r="3.4" fill="#FE947A" opacity="0.7" />
        {/* Cheerful Arched Eyes */}
        <path d="M41 48 Q45 43 49 48" fill="none" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M61 48 Q65 43 69 48" fill="none" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" />
        {/* Nose & Big Smile */}
        <ellipse cx="55" cy="59" rx="3.8" ry="2.6" fill={OUTLINE} />
        <path d="M50 63.5 Q55 68 60 63.5" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/**
 * 3. CuteLionMascot:
 * Smiling golden-orange baby lion with a fluffy rounded mane and sparkling eyes.
 */
export const CuteLionMascot: React.FC<SvgProps> = ({ className = 'w-16 h-16' }) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      role="img"
      aria-label="Cute smiling baby lion mascot with fluffy mane"
    >
      <defs>
        <radialGradient id={`${uid}-mane`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#EB9438" />
          <stop offset="100%" stopColor="#CC6E24" />
        </radialGradient>
        <linearGradient id={`${uid}-face`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE07D" />
          <stop offset="100%" stopColor="#F7C948" />
        </linearGradient>
      </defs>

      <circle cx="48" cy="48" r="45" fill="#FFF4CC" stroke={OUTLINE} strokeWidth="2" />

      <g className="animate-mascot-bounce">
        {/* Fluffy Scalloped Mane */}
        <g fill={`url(#${uid}-mane)`} stroke={OUTLINE} strokeWidth="2">
          <circle cx="48" cy="21" r="10" />
          <circle cx="67" cy="27" r="10" />
          <circle cx="75" cy="45" r="10" />
          <circle cx="69" cy="64" r="10" />
          <circle cx="57" cy="74" r="10" />
          <circle cx="39" cy="74" r="10" />
          <circle cx="27" cy="64" r="10" />
          <circle cx="21" cy="45" r="10" />
          <circle cx="29" cy="27" r="10" />
        </g>
        <circle cx="48" cy="48" r="26" fill={`url(#${uid}-mane)`} />

        {/* Rounded Lion Ears */}
        <circle cx="30" cy="27" r="6.5" fill={`url(#${uid}-face)`} stroke={OUTLINE} strokeWidth="2" />
        <circle cx="30" cy="27" r="3" fill="#FE947A" />
        <circle cx="66" cy="27" r="6.5" fill={`url(#${uid}-face)`} stroke={OUTLINE} strokeWidth="2" />
        <circle cx="66" cy="27" r="3" fill="#FE947A" />

        {/* Face */}
        <circle cx="48" cy="50" r="21" fill={`url(#${uid}-face)`} stroke={OUTLINE} strokeWidth="2.2" />
        <ellipse cx="48" cy="56" rx="11" ry="8" fill="#FFF8DD" stroke={OUTLINE} strokeWidth="1.5" />

        {/* Cheeks */}
        <circle cx="34" cy="54" r="3.2" fill="#FE947A" opacity="0.65" />
        <circle cx="62" cy="54" r="3.2" fill="#FE947A" opacity="0.65" />

        {/* Sparkling Blinking Eyes */}
        <g className="animate-mascot-blink">
          <circle cx="40" cy="46" r="3.2" fill={OUTLINE} />
          <circle cx="56" cy="46" r="3.2" fill={OUTLINE} />
          <circle cx="41.2" cy="44.7" r="1.3" fill="#FFFFFF" />
          <circle cx="57.2" cy="44.7" r="1.3" fill="#FFFFFF" />
          <circle cx="39" cy="47.2" r="0.6" fill="#FFFFFF" />
          <circle cx="55" cy="47.2" r="0.6" fill="#FFFFFF" />
        </g>

        {/* Nose & Smile */}
        <polygon points="44,53 52,53 48,57" fill="#994530" stroke={OUTLINE} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M43 60 Q48 64 53 60" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/**
 * 4. CheerfulSquirrel:
 * Happy reddish-brown squirrel with a fluffy curled tail clapping its hands.
 */
export const CheerfulSquirrel: React.FC<SvgProps> = ({ className = 'w-16 h-16' }) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 110 110"
      className={className}
      role="img"
      aria-label="Cheerful reddish-brown squirrel clapping its paws"
    >
      <defs>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F6FFF5" />
          <stop offset="100%" stopColor="#E1F2E7" />
        </radialGradient>
        <linearGradient id={`${uid}-fur`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C86D44" />
          <stop offset="100%" stopColor="#9E4B2B" />
        </linearGradient>
      </defs>

      <circle cx="55" cy="55" r="52" fill={`url(#${uid}-bg)`} stroke={OUTLINE} strokeWidth="2.2" />

      <g className="animate-mascot-bounce">
        {/* Fluffy Curled Tail */}
        <path
          d="M66 86 C94 86, 100 50, 84 35 C72 25, 62 39, 71 50 C76 56, 68 68, 60 72 Z"
          fill={`url(#${uid}-fur)`}
          stroke={OUTLINE}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M81 40 C75 37, 72 44, 76 49" fill="none" stroke="#FFE8E1" strokeWidth="2.4" strokeLinecap="round" />

        {/* Ears */}
        <ellipse cx="36" cy="27" rx="5.5" ry="10" transform="rotate(-12 36 27)" fill={`url(#${uid}-fur)`} stroke={OUTLINE} strokeWidth="2" />
        <ellipse cx="36" cy="28" rx="2.6" ry="6" transform="rotate(-12 36 28)" fill="#FFE8E1" />
        <ellipse cx="58" cy="27" rx="5.5" ry="10" transform="rotate(12 58 27)" fill={`url(#${uid}-fur)`} stroke={OUTLINE} strokeWidth="2" />
        <ellipse cx="58" cy="28" rx="2.6" ry="6" transform="rotate(12 58 28)" fill="#FFE8E1" />

        {/* Body */}
        <ellipse cx="47" cy="76" rx="18" ry="19" fill={`url(#${uid}-fur)`} stroke={OUTLINE} strokeWidth="2.2" />
        <ellipse cx="46" cy="79" rx="11" ry="13" fill="#F9E3CE" />

        {/* Head */}
        <ellipse cx="47" cy="48" rx="20" ry="18" fill={`url(#${uid}-fur)`} stroke={OUTLINE} strokeWidth="2.2" />
        {/* Cheeks */}
        <circle cx="34" cy="52" r="4" fill="#FE947A" opacity="0.7" />
        <circle cx="60" cy="52" r="4" fill="#FE947A" opacity="0.7" />

        {/* Blinking Eyes */}
        <g className="animate-mascot-blink">
          <circle cx="39" cy="45" r="2.7" fill={OUTLINE} />
          <circle cx="55" cy="45" r="2.7" fill={OUTLINE} />
          <circle cx="40" cy="44" r="1" fill="#FFFFFF" />
          <circle cx="56" cy="44" r="1" fill="#FFFFFF" />
        </g>

        {/* Nose & Happy Smile */}
        <ellipse cx="47" cy="51" rx="3" ry="2.2" fill={OUTLINE} />
        <path d="M42 56 Q47 60 52 56" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />

        {/* Clapping Paws */}
        <g className="animate-mascot-clap">
          <ellipse cx="36" cy="72" rx="6" ry="8" transform="rotate(-25 36 72)" fill={`url(#${uid}-fur)`} stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="56" cy="72" rx="6" ry="8" transform="rotate(25 56 72)" fill={`url(#${uid}-fur)`} stroke={OUTLINE} strokeWidth="2" />
          {/* Clap Sparkle Lines */}
          <line x1="46" y1="59" x2="46" y2="54" stroke="#F7C948" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="39" y1="62" x2="35" y2="58" stroke="#F7C948" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="53" y1="62" x2="57" y2="58" stroke="#F7C948" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};

/**
 * 5. SubjectIcons:
 * - AppleIcon (glossy cute red apple with a happy face and green leaf)
 * - BallIcon (pastel striped beach ball)
 * - CatIcon (cute sitting orange tabby kitten)
 * - ChickIcon (fluffy yellow baby chick for counting exercises)
 * - OwlTeacherIcon (wise friendly owl wearing round glasses for Parent Dashboard)
 */
export const AppleIcon: React.FC<SvgProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Cute red apple">
      <defs>
        <radialGradient id={`${uid}-apple`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FF7A6B" />
          <stop offset="100%" stopColor="#D94537" />
        </radialGradient>
      </defs>
      {/* Stem & Green Leaf */}
      <path d="M32 16 Q34 8 41 7" fill="none" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
      <ellipse
        cx="41"
        cy="12"
        rx="7.5"
        ry="4"
        transform="rotate(-22 41 12)"
        fill="#65A37B"
        stroke={OUTLINE}
        strokeWidth="1.8"
      />
      {/* Apple Body */}
      <path
        d="M32 20 C21 15, 11 24, 13 38 C15 51, 24 56, 31 53.5 C32 53, 32 53, 33 53.5 C40 56, 49 51, 51 38 C53 24, 43 15, 32 20 Z"
        fill={`url(#${uid}-apple)`}
        stroke={OUTLINE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Glossy Highlight */}
      <ellipse cx="22" cy="29" rx="3" ry="5.5" transform="rotate(18 22 29)" fill="#FFFFFF" opacity="0.55" />
      {/* Cute Happy Face */}
      <circle cx="26" cy="37" r="2.1" fill={OUTLINE} />
      <circle cx="38" cy="37" r="2.1" fill={OUTLINE} />
      <circle cx="22.5" cy="40.5" r="2.4" fill="#FFB8B0" opacity="0.7" />
      <circle cx="41.5" cy="40.5" r="2.4" fill="#FFB8B0" opacity="0.7" />
      <path d="M29 41.5 Q32 45 35 41.5" fill="none" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

export const BallIcon: React.FC<SvgProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Pastel striped beach ball">
      <defs>
        <clipPath id={`${uid}-clip`}>
          <circle cx="32" cy="32" r="22" />
        </clipPath>
      </defs>
      <circle cx="32" cy="32" r="22" fill="#FFF4CC" />
      <g clipPath={`url(#${uid}-clip)`}>
        <path d="M10 32 Q22 10 32 32 Q22 54 10 32 Z" fill="#FE947A" />
        <path d="M54 32 Q42 10 32 32 Q42 54 54 32 Z" fill="#68B3E5" />
        <path d="M32 10 Q42 21 32 32 Q22 21 32 10 Z" fill="#89C49D" />
        <path d="M32 32 Q42 43 32 54 Q22 43 32 32 Z" fill="#F7C948" />
        <path d="M18 14 Q32 32 18 50" fill="none" stroke={OUTLINE} strokeWidth="1.8" />
        <path d="M46 14 Q32 32 46 50" fill="none" stroke={OUTLINE} strokeWidth="1.8" />
      </g>
      <circle cx="32" cy="32" r="4.5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.8" />
      <circle cx="32" cy="32" r="22" fill="none" stroke={OUTLINE} strokeWidth="2.2" />
      <ellipse cx="23" cy="20" rx="3" ry="1.8" transform="rotate(-30 23 20)" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
};

export const CatIcon: React.FC<SvgProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Cute sitting orange tabby kitten">
      <defs>
        <linearGradient id={`${uid}-cat`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBB87C" />
          <stop offset="100%" stopColor="#EE9452" />
        </linearGradient>
      </defs>
      {/* Curled Tail */}
      <path
        d="M44 52 Q56 50 54 38"
        fill="none"
        stroke={OUTLINE}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M44 52 Q56 50 54 38"
        fill="none"
        stroke="#EE9452"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Sitting Body */}
      <ellipse cx="31" cy="45" rx="13" ry="12" fill={`url(#${uid}-cat)`} stroke={OUTLINE} strokeWidth="2" />
      <ellipse cx="31" cy="47" rx="7" ry="8" fill="#FFF4CC" />
      {/* Front Paws */}
      <ellipse cx="25" cy="54" rx="4" ry="3" fill="#FFF4CC" stroke={OUTLINE} strokeWidth="1.6" />
      <ellipse cx="37" cy="54" rx="4" ry="3" fill="#FFF4CC" stroke={OUTLINE} strokeWidth="1.6" />
      {/* Ears */}
      <polygon points="17,24 19,10 29,18" fill={`url(#${uid}-cat)`} stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <polygon points="45,24 43,10 33,18" fill={`url(#${uid}-cat)`} stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <polygon points="20,22 21,14 27,19" fill="#FFE8E1" />
      <polygon points="42,22 41,14 35,19" fill="#FFE8E1" />
      {/* Head */}
      <ellipse cx="31" cy="27" rx="15" ry="12.5" fill={`url(#${uid}-cat)`} stroke={OUTLINE} strokeWidth="2" />
      {/* Tabby Forehead Stripes */}
      <line x1="31" y1="16" x2="31" y2="20" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="27" y1="17" x2="28" y2="20" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="35" y1="17" x2="34" y2="20" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
      {/* Eyes, Nose & Whiskers */}
      <circle cx="25.5" cy="26" r="2.1" fill={OUTLINE} />
      <circle cx="36.5" cy="26" r="2.1" fill={OUTLINE} />
      <circle cx="26.2" cy="25.3" r="0.7" fill="#FFFFFF" />
      <circle cx="37.2" cy="25.3" r="0.7" fill="#FFFFFF" />
      <polygon points="29,29.5 33,29.5 31,32" fill="#FE947A" />
      <path d="M27.5 33.5 Q31 36 34.5 33.5" fill="none" stroke={OUTLINE} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="13" y1="28" x2="20" y2="29" stroke={OUTLINE} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="13" y1="32" x2="20" y2="31" stroke={OUTLINE} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="42" y1="29" x2="49" y2="28" stroke={OUTLINE} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="42" y1="31" x2="49" y2="32" stroke={OUTLINE} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
};

export const ChickIcon: React.FC<SvgProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Fluffy yellow baby chick">
      <defs>
        <radialGradient id={`${uid}-chick`} cx="45%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#FFE885" />
          <stop offset="100%" stopColor="#F5BD2F" />
        </radialGradient>
      </defs>
      {/* Head Tuft */}
      <path d="M30 14 Q32 7 35 12 Q38 8 37 15" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
      {/* Little Feet */}
      <path d="M25 51 L25 56 M22 56 L28 56" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M39 51 L39 56 M36 56 L42 56" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
      {/* Wings */}
      <ellipse cx="14" cy="36" rx="4.5" ry="7.5" transform="rotate(18 14 36)" fill="#F3B728" stroke={OUTLINE} strokeWidth="1.8" />
      <ellipse cx="50" cy="36" rx="4.5" ry="7.5" transform="rotate(-18 50 36)" fill="#F3B728" stroke={OUTLINE} strokeWidth="1.8" />
      {/* Fluffy Body */}
      <circle cx="32" cy="35" r="18" fill={`url(#${uid}-chick)`} stroke={OUTLINE} strokeWidth="2" />
      {/* Cheeks & Eyes */}
      <circle cx="21" cy="36" r="3" fill="#FE947A" opacity="0.7" />
      <circle cx="43" cy="36" r="3" fill="#FE947A" opacity="0.7" />
      <circle cx="25.5" cy="31" r="2.3" fill={OUTLINE} />
      <circle cx="38.5" cy="31" r="2.3" fill={OUTLINE} />
      <circle cx="26.3" cy="30.2" r="0.8" fill="#FFFFFF" />
      <circle cx="39.3" cy="30.2" r="0.8" fill="#FFFFFF" />
      {/* Beak */}
      <polygon points="28.5,35 35.5,35 32,40" fill="#E36E45" stroke={OUTLINE} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
};

export const OwlTeacherIcon: React.FC<SvgProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg viewBox="0 0 80 80" className={className} role="img" aria-label="Wise teacher owl wearing round glasses">
      <defs>
        <linearGradient id={`${uid}-owl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7596B8" />
          <stop offset="100%" stopColor="#527292" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="38" fill="#E2F2FD" stroke={OUTLINE} strokeWidth="2" />
      {/* Ear Tufts */}
      <polygon points="20,28 23,14 33,24" fill="#466380" stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="60,28 57,14 47,24" fill="#466380" stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Body */}
      <ellipse cx="40" cy="45" rx="22" ry="22" fill={`url(#${uid}-owl)`} stroke={OUTLINE} strokeWidth="2" />
      {/* Soft Belly */}
      <ellipse cx="40" cy="56" rx="13" ry="10" fill="#FAF8F5" />
      <path d="M35 53 Q40 56 45 53" fill="none" stroke="#C0C9BF" strokeWidth="1.6" strokeLinecap="round" />
      {/* Eye Patches */}
      <circle cx="30" cy="38" r="9.5" fill="#FFFFFF" />
      <circle cx="50" cy="38" r="9.5" fill="#FFFFFF" />
      {/* Blinking Eyes */}
      <g className="animate-mascot-blink">
        <circle cx="30" cy="38" r="3.4" fill={OUTLINE} />
        <circle cx="50" cy="38" r="3.4" fill={OUTLINE} />
        <circle cx="31.2" cy="36.8" r="1.2" fill="#FFFFFF" />
        <circle cx="51.2" cy="36.8" r="1.2" fill="#FFFFFF" />
      </g>
      {/* Round Teacher Glasses */}
      <circle cx="30" cy="38" r="10.2" fill="none" stroke={OUTLINE} strokeWidth="2.2" />
      <circle cx="50" cy="38" r="10.2" fill="none" stroke={OUTLINE} strokeWidth="2.2" />
      <line x1="40" y1="38" x2="40" y2="38" stroke={OUTLINE} strokeWidth="2.2" />
      <path d="M39.5 38 Q40 36.5 40.5 38" fill="none" stroke={OUTLINE} strokeWidth="2" />
      {/* Beak */}
      <polygon points="36.5,43 43.5,43 40,49" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
};

export const SubjectIcons = {
  AppleIcon,
  BallIcon,
  CatIcon,
  ChickIcon,
  OwlTeacherIcon,
};

interface MascotAvatarProps {
  type: MascotType;
  className?: string;
}

export const MascotAvatar: React.FC<MascotAvatarProps> = ({ type, className = 'w-12 h-12' }) => {
  switch (type) {
    case 'fox':
      return <CelebratingFox className={className} />;
    case 'lion':
      return <CuteLionMascot className={className} />;
    case 'owl':
      return <OwlTeacherIcon className={className} />;
    case 'chick':
      return <ChickIcon className={className} />;
    case 'squirrel':
      return <CheerfulSquirrel className={className} />;
    case 'emma':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#E1F2E7" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="40" cy="36" r="24" fill="#6E4730" />
          <circle cx="20" cy="42" r="9" fill="#6E4730" />
          <circle cx="60" cy="42" r="9" fill="#6E4730" />
          <path d="M18 72 C22 57, 58 57, 62 72 Z" fill="#42815A" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="40" cy="40" r="18" fill="#FAD2B8" stroke={OUTLINE} strokeWidth="1.8" />
          <path d="M22 36 C25 22, 55 22, 58 36 C50 30, 30 30, 22 36 Z" fill="#6E4730" />
          <circle cx="29" cy="44" r="3.2" fill="#FE947A" opacity="0.7" />
          <circle cx="51" cy="44" r="3.2" fill="#FE947A" opacity="0.7" />
          <circle cx="33" cy="39" r="2.4" fill={OUTLINE} />
          <circle cx="47" cy="39" r="2.4" fill={OUTLINE} />
          <circle cx="33.8" cy="38.2" r="0.8" fill="#FFFFFF" />
          <circle cx="47.8" cy="38.2" r="0.8" fill="#FFFFFF" />
          <path d="M35 47 Q40 52 45 47" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="53" cy="27" rx="4" ry="2.2" transform="rotate(-25 53 27)" fill="#F7C948" stroke={OUTLINE} strokeWidth="1" />
        </svg>
      );
    case 'bear':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#E1F2E7" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="22" cy="24" r="9" fill="#9C6B49" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="22" cy="24" r="4.5" fill="#EAC3A3" />
          <circle cx="58" cy="24" r="9" fill="#9C6B49" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="58" cy="24" r="4.5" fill="#EAC3A3" />
          <circle cx="40" cy="43" r="22" fill="#9C6B49" stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="40" cy="49" rx="11" ry="8.5" fill="#F6E0CC" />
          <circle cx="26" cy="46" r="3" fill="#FE947A" opacity="0.6" />
          <circle cx="54" cy="46" r="3" fill="#FE947A" opacity="0.6" />
          <circle cx="31" cy="39" r="2.6" fill={OUTLINE} />
          <circle cx="49" cy="39" r="2.6" fill={OUTLINE} />
          <circle cx="32" cy="38" r="0.9" fill="#FFFFFF" />
          <circle cx="50" cy="38" r="0.9" fill="#FFFFFF" />
          <ellipse cx="40" cy="46" rx="4" ry="2.8" fill={OUTLINE} />
          <path d="M36 52 Q40 55 44 52" fill="none" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'bunny':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#F0EBFA" stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="30" cy="22" rx="6.5" ry="15" transform="rotate(-8 30 22)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.8" />
          <ellipse cx="30" cy="23" rx="3.2" ry="10" transform="rotate(-8 30 23)" fill="#FFB8B8" />
          <ellipse cx="50" cy="22" rx="6.5" ry="15" transform="rotate(8 50 22)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.8" />
          <ellipse cx="50" cy="23" rx="3.2" ry="10" transform="rotate(8 50 23)" fill="#FFB8B8" />
          <ellipse cx="40" cy="48" rx="20" ry="17" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="27" cy="51" r="3.2" fill="#FFB8B8" opacity="0.7" />
          <circle cx="53" cy="51" r="3.2" fill="#FFB8B8" opacity="0.7" />
          <circle cx="32" cy="45" r="2.5" fill={OUTLINE} />
          <circle cx="48" cy="45" r="2.5" fill={OUTLINE} />
          <circle cx="33" cy="44" r="0.8" fill="#FFFFFF" />
          <circle cx="49" cy="44" r="0.8" fill="#FFFFFF" />
          <polygon points="37,50 43,50 40,53" fill="#FE947A" />
          <path d="M36 55 Q40 58 44 55" fill="none" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
};

export const PictureIllustration: React.FC<{
  id: PictureIllustrationId;
  className?: string;
}> = ({ id, className = 'w-12 h-12' }) => {
  switch (id) {
    case 'apple':
      return <AppleIcon className={className} />;
    case 'ball':
      return <BallIcon className={className} />;
    case 'cat':
      return <CatIcon className={className} />;
    case 'chick':
      return <ChickIcon className={className} />;
    case 'dog':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="15" cy="34" rx="6" ry="13" transform="rotate(14 15 34)" fill="#8C5A3C" stroke={OUTLINE} strokeWidth="1.8" />
          <ellipse cx="49" cy="34" rx="6" ry="13" transform="rotate(-14 49 34)" fill="#8C5A3C" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="32" cy="34" r="18" fill="#C98A5B" stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="32" cy="40" rx="9" ry="7" fill="#F7DFC7" />
          <circle cx="25" cy="30" r="2.4" fill={OUTLINE} />
          <circle cx="39" cy="30" r="2.4" fill={OUTLINE} />
          <ellipse cx="32" cy="37" rx="3.5" ry="2.5" fill={OUTLINE} />
          <path d="M28 43 Q32 46 36 43" fill="none" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'sun':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g stroke="#F7C948" strokeWidth="4" strokeLinecap="round">
            <line x1="32" y1="6" x2="32" y2="12" />
            <line x1="32" y1="52" x2="32" y2="58" />
            <line x1="6" y1="32" x2="12" y2="32" />
            <line x1="52" y1="32" x2="58" y2="32" />
            <line x1="14" y1="14" x2="18" y2="18" />
            <line x1="46" y1="46" x2="50" y2="50" />
            <line x1="50" y1="14" x2="46" y2="18" />
            <line x1="18" y1="46" x2="14" y2="50" />
          </g>
          <circle cx="32" cy="32" r="15" fill="#F7C948" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="27" cy="30" r="2" fill={OUTLINE} />
          <circle cx="37" cy="30" r="2" fill={OUTLINE} />
          <path d="M27 36 Q32 40 37 36" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'fish':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon points="44,32 57,21 55,43" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />
          <ellipse cx="29" cy="32" rx="18" ry="13" fill="#68B3E5" stroke={OUTLINE} strokeWidth="2" />
          <path d="M24 19 Q30 10 35 19" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.6" />
          <circle cx="20" cy="29" r="2.4" fill={OUTLINE} />
          <circle cx="21" cy="28" r="0.8" fill="#FFFFFF" />
          <path d="M16 36 Q20 39 24 36" fill="none" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'duck':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="34" cy="40" rx="17" ry="13" fill="#F7C948" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="24" cy="25" r="11" fill="#F7C948" stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="13" cy="27" rx="6" ry="3.2" fill="#E36E45" stroke={OUTLINE} strokeWidth="1.5" />
          <circle cx="22" cy="23" r="2.1" fill={OUTLINE} />
          <ellipse cx="36" cy="40" rx="8" ry="5" fill="#F3B728" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon
            points="32,8 39,23 55,25 43,36 46,53 32,45 18,53 21,36 9,25 25,23"
            fill="#F7C948"
            stroke={OUTLINE}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="27" cy="30" r="2" fill={OUTLINE} />
          <circle cx="37" cy="30" r="2" fill={OUTLINE} />
          <path d="M28 36 Q32 39 36 36" fill="none" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'tree':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="27" y="38" width="10" height="18" rx="3" fill="#8C5A3C" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="32" cy="26" r="16" fill="#42815A" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="21" cy="32" r="11" fill="#286743" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="43" cy="32" r="11" fill="#42815A" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="26" cy="24" r="2.5" fill="#E35443" />
          <circle cx="38" cy="29" r="2.5" fill="#E35443" />
        </svg>
      );
    case 'fox':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon points="14,26 18,10 29,20" fill="#EA6B3D" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="50,26 46,10 35,20" fill="#EA6B3D" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="18,24 20,15 26,20" fill="#FFE8E1" />
          <polygon points="46,24 44,15 38,20" fill="#FFE8E1" />
          <ellipse cx="32" cy="36" rx="18" ry="15" fill="#EA6B3D" stroke={OUTLINE} strokeWidth="2" />
          <path d="M15 37 Q24 33 32 45 Q40 33 49 37 Q44 51 32 51 Q20 51 15 37 Z" fill="#FFFFFF" />
          <circle cx="24" cy="32" r="2.2" fill={OUTLINE} />
          <circle cx="40" cy="32" r="2.2" fill={OUTLINE} />
          <circle cx="24.8" cy="31.2" r="0.7" fill="#FFFFFF" />
          <circle cx="40.8" cy="31.2" r="0.7" fill="#FFFFFF" />
          <ellipse cx="32" cy="41" rx="3" ry="2.2" fill={OUTLINE} />
          <path d="M28 45 Q32 48 36 45" fill="none" stroke={OUTLINE} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'banana':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M44 12 C48 25, 42 44, 18 50 C13 51, 11 46, 15 43 C29 37, 36 26, 38 14 C39 10, 43 10, 44 12 Z"
            fill="#F7D348"
            stroke={OUTLINE}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M39 11 L43 9" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M14 48 L11 50" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="34" r="1.8" fill={OUTLINE} />
          <circle cx="38" cy="37" r="1.8" fill={OUTLINE} />
          <path d="M31 40 Q34 43 37 41" fill="none" stroke={OUTLINE} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'orange':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 15 Q34 9 39 9" fill="none" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="40" cy="13" rx="6.5" ry="3.5" transform="rotate(-20 40 13)" fill="#65A37B" stroke={OUTLINE} strokeWidth="1.6" />
          <circle cx="32" cy="36" r="18" fill="#FB9B3B" stroke={OUTLINE} strokeWidth="2.2" />
          <ellipse cx="23" cy="27" rx="2.5" ry="4.5" transform="rotate(20 23 27)" fill="#FFFFFF" opacity="0.5" />
          <circle cx="26" cy="35" r="2.1" fill={OUTLINE} />
          <circle cx="38" cy="35" r="2.1" fill={OUTLINE} />
          <circle cx="22.5" cy="38.5" r="2.2" fill="#FE7858" opacity="0.65" />
          <circle cx="41.5" cy="38.5" r="2.2" fill="#FE7858" opacity="0.65" />
          <path d="M29 40 Q32 43.5 35 40" fill="none" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M18 30 L24 19 C25 17, 27 16, 30 16 L40 16 C43 16, 45 17, 46 19 L51 30 Z"
            fill="#68B3E5"
            stroke={OUTLINE}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="9" y="29" width="46" height="16" rx="7" fill="#FE7B63" stroke={OUTLINE} strokeWidth="2.2" />
          <path d="M25 20 L31 20 L31 29 L21 29 Z" fill="#E2F2FD" stroke={OUTLINE} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M35 20 L43 20 L47 29 L35 29 Z" fill="#E2F2FD" stroke={OUTLINE} strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="51" cy="36" r="2.5" fill="#FFF4CC" stroke={OUTLINE} strokeWidth="1.2" />
          <circle cx="20" cy="46" r="6.5" fill="#4A3B32" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="20" cy="46" r="2.6" fill="#FAF8F5" />
          <circle cx="44" cy="46" r="6.5" fill="#4A3B32" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="44" cy="46" r="2.6" fill="#FAF8F5" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="10" y="16" width="44" height="34" rx="4" fill="#65A37B" stroke={OUTLINE} strokeWidth="2.2" />
          <path
            d="M14 19 Q23 15 32 20 L32 47 Q23 42 14 46 Z"
            fill="#FFFDF5"
            stroke={OUTLINE}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M50 19 Q41 15 32 20 L32 47 Q41 42 50 46 Z"
            fill="#FFFFFF"
            stroke={OUTLINE}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="18" y1="27" x2="27" y2="27" stroke="#286743" strokeWidth="2" strokeLinecap="round" />
          <line x1="18" y1="33" x2="27" y2="33" stroke="#65A37B" strokeWidth="2" strokeLinecap="round" />
          <line x1="37" y1="27" x2="46" y2="27" stroke="#00628D" strokeWidth="2" strokeLinecap="round" />
          <line x1="37" y1="33" x2="46" y2="33" stroke="#68B3E5" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'red-circle':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="21" fill="#EE5A49" stroke={OUTLINE} strokeWidth="2.4" />
          <ellipse cx="23" cy="22" rx="4" ry="2.2" transform="rotate(-30 23 22)" fill="#FFFFFF" opacity="0.5" />
          <circle cx="26" cy="31" r="2.2" fill={OUTLINE} />
          <circle cx="38" cy="31" r="2.2" fill={OUTLINE} />
          <path d="M28 37 Q32 41 36 37" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'blue-square':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="12" y="12" width="40" height="40" rx="6" fill="#4BA3DF" stroke={OUTLINE} strokeWidth="2.4" />
          <ellipse cx="21" cy="20" rx="3.5" ry="1.8" transform="rotate(-20 21 20)" fill="#FFFFFF" opacity="0.5" />
          <circle cx="26" cy="31" r="2.2" fill={OUTLINE} />
          <circle cx="38" cy="31" r="2.2" fill={OUTLINE} />
          <path d="M28 37 Q32 41 36 37" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'yellow-star':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon
            points="32,7 39.5,22.5 56.5,24.8 44,36.8 47,53.8 32,45.5 17,53.8 20,36.8 7.5,24.8 24.5,22.5"
            fill="#F7C948"
            stroke={OUTLINE}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="27" cy="30" r="2.1" fill={OUTLINE} />
          <circle cx="37" cy="30" r="2.1" fill={OUTLINE} />
          <path d="M28 36.5 Q32 40 36 36.5" fill="none" stroke={OUTLINE} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'elephant':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="15" cy="30" rx="9" ry="13" transform="rotate(-12 15 30)" fill="#9BBAD4" stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="15" cy="31" rx="5" ry="8" transform="rotate(-12 15 31)" fill="#FFD6DB" />
          <ellipse cx="49" cy="30" rx="9" ry="13" transform="rotate(12 49 30)" fill="#9BBAD4" stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="49" cy="31" rx="5" ry="8" transform="rotate(12 49 31)" fill="#FFD6DB" />
          <circle cx="32" cy="31" r="15" fill="#B2CCE2" stroke={OUTLINE} strokeWidth="2.2" />
          <path
            d="M29 34 Q28 49 36 50 Q40 50 39 45"
            fill="none"
            stroke={OUTLINE}
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M29 34 Q28 49 36 50 Q40 50 39 45"
            fill="none"
            stroke="#B2CCE2"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="25" cy="27" r="2.2" fill={OUTLINE} />
          <circle cx="39" cy="27" r="2.2" fill={OUTLINE} />
          <circle cx="25.7" cy="26.3" r="0.7" fill="#FFFFFF" />
          <circle cx="39.7" cy="26.3" r="0.7" fill="#FFFFFF" />
          <circle cx="22" cy="32" r="2.4" fill="#FE947A" opacity="0.65" />
          <circle cx="42" cy="32" r="2.4" fill="#FE947A" opacity="0.65" />
        </svg>
      );
    case 'balloon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 45 Q29 52 33 58" fill="none" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
          <polygon points="29,43 35,43 32,46" fill="#EE5A49" stroke={OUTLINE} strokeWidth="1.4" strokeLinejoin="round" />
          <ellipse cx="32" cy="25" rx="15" ry="18" fill="#FE6E5D" stroke={OUTLINE} strokeWidth="2.2" />
          <ellipse cx="24" cy="18" rx="3" ry="5.5" transform="rotate(20 24 18)" fill="#FFFFFF" opacity="0.55" />
          <circle cx="27" cy="25" r="2" fill={OUTLINE} />
          <circle cx="37" cy="25" r="2" fill={OUTLINE} />
          <path d="M29 30 Q32 33 35 30" fill="none" stroke={OUTLINE} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'strawberry':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M22 18 Q32 10 42 18 L32 23 Z" fill="#42815A" stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M18 24 C18 42, 27 54, 32 54 C37 54, 46 42, 46 24 C46 18, 18 18, 18 24 Z" fill="#E35443" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="27" cy="30" r="1.5" fill="#FFF4CC" />
          <circle cx="37" cy="30" r="1.5" fill="#FFF4CC" />
          <circle cx="32" cy="38" r="1.5" fill="#FFF4CC" />
          <circle cx="27" cy="43" r="1.5" fill="#FFF4CC" />
          <circle cx="37" cy="43" r="1.5" fill="#FFF4CC" />
        </svg>
      );
    case 'acorn':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 10 L32 17" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M18 26 C18 39, 25 52, 32 54 C39 52, 46 39, 46 26 Z" fill="#C98A5B" stroke={OUTLINE} strokeWidth="2" />
          <path d="M15 26 C15 17, 49 17, 49 26 L49 29 L15 29 Z" fill="#7D4E2D" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
          <ellipse cx="26" cy="36" rx="2.2" ry="4" fill="#F6E0CC" opacity="0.55" />
        </svg>
      );
    case 'goat':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M22 20 Q17 10 24 10" fill="none" stroke="#C98A5B" strokeWidth="4" strokeLinecap="round" />
          <path d="M42 20 Q47 10 40 10" fill="none" stroke="#C98A5B" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="14" cy="29" rx="5" ry="3" transform="rotate(-20 14 29)" fill="#FAF8F5" stroke={OUTLINE} strokeWidth="1.6" />
          <ellipse cx="50" cy="29" rx="5" ry="3" transform="rotate(20 50 29)" fill="#FAF8F5" stroke={OUTLINE} strokeWidth="1.6" />
          <ellipse cx="32" cy="34" rx="16" ry="15" fill="#FFFDF5" stroke={OUTLINE} strokeWidth="2" />
          <path d="M28 49 L32 56 L36 49 Z" fill="#E8DFD3" stroke={OUTLINE} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="25" cy="30" r="2.1" fill={OUTLINE} />
          <circle cx="39" cy="30" r="2.1" fill={OUTLINE} />
          <ellipse cx="32" cy="40" rx="7" ry="5" fill="#FFE8E1" />
          <path d="M29 41 Q32 44 35 41" fill="none" stroke={OUTLINE} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'hat':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="32" cy="43" rx="24" ry="7" fill="#68B3E5" stroke={OUTLINE} strokeWidth="2.2" />
          <path d="M18 41 L22 18 C23 14, 41 14, 42 18 L46 41 Z" fill="#68B3E5" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M19 35 Q32 38 45 35 L46 40 Q32 43 18 40 Z" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.6" />
        </svg>
      );
    case 'igloo':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M10 48 A22 22 0 0 1 54 48 Z" fill="#E2F2FD" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="14" y1="36" x2="50" y2="36" stroke="#68B3E5" strokeWidth="1.6" />
          <line x1="22" y1="26" x2="42" y2="26" stroke="#68B3E5" strokeWidth="1.6" />
          <line x1="32" y1="26" x2="32" y2="36" stroke="#68B3E5" strokeWidth="1.6" />
          <path d="M24 48 L24 38 A8 8 0 0 1 40 38 L40 48 Z" fill="#00628D" stroke={OUTLINE} strokeWidth="2" />
        </svg>
      );
    case 'jam':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="17" y="21" width="30" height="33" rx="7" fill="#E35443" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="15" y="13" width="34" height="9" rx="4" fill="#F7C948" stroke={OUTLINE} strokeWidth="2" />
          <rect x="21" y="29" width="22" height="16" rx="4" fill="#FFFDF5" stroke={OUTLINE} strokeWidth="1.5" />
          <circle cx="32" cy="37" r="4.5" fill="#FE947A" />
        </svg>
      );
    case 'kite':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 44 Q28 52 36 57" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
          <polygon points="32,8 50,26 32,46 14,26" fill="#F7C948" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="32,8 50,26 32,26" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="32,26 14,26 32,46" fill="#68B3E5" stroke={OUTLINE} strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="32" y1="8" x2="32" y2="46" stroke={OUTLINE} strokeWidth="1.6" />
          <line x1="14" y1="26" x2="50" y2="26" stroke={OUTLINE} strokeWidth="1.6" />
        </svg>
      );
    case 'lion':
      return <CuteLionMascot className={className} />;
    case 'moon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M39 11 A21 21 0 1 0 53 43 A16 16 0 1 1 39 11 Z"
            fill="#F7C948"
            stroke={OUTLINE}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="31" r="2" fill={OUTLINE} />
          <path d="M23 37 Q27 40 31 37" fill="none" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'nest':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="26" cy="29" rx="6" ry="8" fill="#E2F2FD" stroke={OUTLINE} strokeWidth="1.8" />
          <ellipse cx="38" cy="29" rx="6" ry="8" fill="#FFF4CC" stroke={OUTLINE} strokeWidth="1.8" />
          <path d="M10 34 Q32 42 54 34 C54 49, 44 54, 32 54 C20 54, 10 49, 10 34 Z" fill="#9C6B49" stroke={OUTLINE} strokeWidth="2.2" />
          <path d="M16 40 Q32 46 48 40" fill="none" stroke="#6E4730" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'pig':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon points="16,25 18,12 28,20" fill="#FFB4B8" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="48,25 46,12 36,20" fill="#FFB4B8" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="32" cy="36" r="19" fill="#FFC9CC" stroke={OUTLINE} strokeWidth="2.2" />
          <ellipse cx="32" cy="40" rx="8.5" ry="6" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="29" cy="40" r="1.5" fill={OUTLINE} />
          <circle cx="35" cy="40" r="1.5" fill={OUTLINE} />
          <circle cx="23" cy="31" r="2.2" fill={OUTLINE} />
          <circle cx="41" cy="31" r="2.2" fill={OUTLINE} />
        </svg>
      );
    case 'queen':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon
            points="12,46 14,20 26,32 32,14 38,32 50,20 52,46"
            fill="#F7C948"
            stroke={OUTLINE}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="12" y="45" width="40" height="7" rx="3" fill="#E39B24" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="32" cy="35" r="3.5" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.3" />
          <circle cx="14" cy="18" r="3" fill="#68B3E5" stroke={OUTLINE} strokeWidth="1.3" />
          <circle cx="32" cy="12" r="3.2" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.3" />
          <circle cx="50" cy="18" r="3" fill="#68B3E5" stroke={OUTLINE} strokeWidth="1.3" />
        </svg>
      );
    case 'rabbit':
      return <MascotAvatar type="bunny" className={className} />;
    case 'umbrella':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 10 L32 48 C32 54, 40 54, 40 48" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M10 34 A22 20 0 0 1 54 34 Q47 30 43 34 Q38 30 32 34 Q26 30 21 34 Q16 30 10 34 Z" fill="#FE947A" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M22 33 A11 19 0 0 1 32 14 A11 19 0 0 1 42 33 Z" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.6" />
        </svg>
      );
    case 'van':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="8" y="18" width="46" height="27" rx="8" fill="#65A37B" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="14" y="23" width="14" height="10" rx="2.5" fill="#E2F2FD" stroke={OUTLINE} strokeWidth="1.5" />
          <rect x="33" y="23" width="15" height="10" rx="2.5" fill="#E2F2FD" stroke={OUTLINE} strokeWidth="1.5" />
          <circle cx="19" cy="46" r="6" fill="#4A3B32" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="19" cy="46" r="2.3" fill="#FAF8F5" />
          <circle cx="44" cy="46" r="6" fill="#4A3B32" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="44" cy="46" r="2.3" fill="#FAF8F5" />
        </svg>
      );
    case 'whale':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M30 18 Q26 10 21 13 M30 18 Q34 10 39 13" fill="none" stroke="#68B3E5" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M11 36 C11 22, 42 20, 46 36 L55 28 L53 42 L45 40 C43 49, 11 49, 11 36 Z"
            fill="#68B3E5"
            stroke={OUTLINE}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <ellipse cx="25" cy="42" rx="11" ry="4.5" fill="#E2F2FD" />
          <circle cx="20" cy="32" r="2.2" fill={OUTLINE} />
          <path d="M14 38 Q19 41 24 38" fill="none" stroke={OUTLINE} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'xylophone':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <line x1="12" y1="24" x2="52" y2="29" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
          <line x1="12" y1="44" x2="52" y2="39" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
          <rect x="11" y="16" width="8" height="34" rx="3" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.8" />
          <rect x="22" y="18" width="8" height="30" rx="3" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.8" />
          <rect x="33" y="20" width="8" height="26" rx="3" fill="#65A37B" stroke={OUTLINE} strokeWidth="1.8" />
          <rect x="44" y="22" width="8" height="22" rx="3" fill="#68B3E5" stroke={OUTLINE} strokeWidth="1.8" />
        </svg>
      );
    case 'yoyo':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 8 Q35 16 32 24" fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="39" r="16" fill="#FE947A" stroke={OUTLINE} strokeWidth="2.2" />
          <circle cx="32" cy="39" r="9" fill="#FFF4CC" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="32" cy="39" r="3" fill="#286743" />
        </svg>
      );
    case 'zebra':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="18" cy="21" rx="4.5" ry="9" transform="rotate(-18 18 21)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="46" cy="21" rx="4.5" ry="9" transform="rotate(18 46 21)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="32" cy="35" rx="16" ry="18" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
          <path d="M22 21 L29 27 M42 21 L35 27 M17 31 L24 34 M47 31 L40 34" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="32" cy="44" rx="10" ry="7" fill="#EAE8E5" stroke={OUTLINE} strokeWidth="1.5" />
          <circle cx="25" cy="31" r="2.2" fill={OUTLINE} />
          <circle cx="39" cy="31" r="2.2" fill={OUTLINE} />
          <circle cx="29" cy="44" r="1.4" fill={OUTLINE} />
          <circle cx="35" cy="44" r="1.4" fill={OUTLINE} />
        </svg>
      );
    case 'day-mon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="10" y="14" width="44" height="38" rx="8" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
          <path d="M10 22 C10 16, 14 14, 18 14 L46 14 C50 14, 54 16, 54 22 L54 26 L10 26 Z" fill="#42815A" stroke={OUTLINE} strokeWidth="2" />
          <text x="32" y="43" textAnchor="middle" fill="#286743" fontSize="13" fontWeight="700" fontFamily="Space Mono, monospace">
            MON
          </text>
        </svg>
      );
    case 'day-fri':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="10" y="14" width="44" height="38" rx="8" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
          <path d="M10 22 C10 16, 14 14, 18 14 L46 14 C50 14, 54 16, 54 22 L54 26 L10 26 Z" fill="#68B3E5" stroke={OUTLINE} strokeWidth="2" />
          <text x="32" y="43" textAnchor="middle" fill="#00628D" fontSize="13" fontWeight="700" fontFamily="Space Mono, monospace">
            FRI
          </text>
        </svg>
      );
    case 'day-sun':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="10" y="14" width="44" height="38" rx="8" fill="#FFF4CC" stroke={OUTLINE} strokeWidth="2.2" />
          <path d="M10 22 C10 16, 14 14, 18 14 L46 14 C50 14, 54 16, 54 22 L54 26 L10 26 Z" fill="#FE947A" stroke={OUTLINE} strokeWidth="2" />
          <text x="32" y="43" textAnchor="middle" fill="#994530" fontSize="13" fontWeight="700" fontFamily="Space Mono, monospace">
            SUN
          </text>
        </svg>
      );
  }
};

/**
 * SleepyWoodlandBear: Cozy bedtime bear resting on a crescent moon & cloud for DailyRestOverlay.
 */
export const SleepyWoodlandBear: React.FC<SvgProps> = ({ className = 'w-40 h-40' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 180 150"
      className={className}
      role="img"
      aria-label="Cozy bear resting peacefully on a soft cloud under the moon"
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E2F2FD" />
          <stop offset="100%" stopColor="#F0EBFA" />
        </linearGradient>
      </defs>
      <circle cx="90" cy="75" r="70" fill={`url(#${uid}-sky)`} stroke={OUTLINE} strokeWidth="2.2" />
      {/* Twinkling stars & crescent moon */}
      <path
        d="M128 28 A14 14 0 1 0 144 48 A11 11 0 1 1 128 28 Z"
        fill="#F7C948"
        stroke={OUTLINE}
        strokeWidth="1.8"
      />
      <g className="animate-mascot-twinkle">
        <polygon points="44,36 46,41 51,41.5 47,45 48,50 44,47.5 40,50 41,45 37,41.5 42,41" fill="#F7C948" stroke={OUTLINE} strokeWidth="1" />
        <polygon points="104,24 105.5,27.5 109,28 106.5,30.5 107,34 104,32 101,34 101.5,30.5 99,28 102.5,27.5" fill="#F7C948" stroke={OUTLINE} strokeWidth="1" />
      </g>
      {/* Fluffy Cloud */}
      <g fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2">
        <circle cx="56" cy="108" r="18" />
        <circle cx="88" cy="102" r="24" />
        <circle cx="122" cy="108" r="18" />
        <rect x="52" y="106" width="74" height="20" rx="10" stroke="none" />
        <line x1="52" y1="126" x2="126" y2="126" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Sleepy Bear tucked in sage blanket */}
      <g className="animate-mascot-bounce">
        <circle cx="66" cy="64" r="7" fill="#A8744B" stroke={OUTLINE} strokeWidth="2" />
        <circle cx="66" cy="64" r="3.5" fill="#F2CFAF" />
        <circle cx="96" cy="64" r="7" fill="#A8744B" stroke={OUTLINE} strokeWidth="2" />
        <circle cx="96" cy="64" r="3.5" fill="#F2CFAF" />
        <circle cx="81" cy="77" r="19" fill="#A8744B" stroke={OUTLINE} strokeWidth="2.2" />
        <ellipse cx="81" cy="82" rx="9" ry="7" fill="#F6E0CC" />
        <ellipse cx="81" cy="80" rx="3" ry="2.2" fill={OUTLINE} />
        {/* Closed peaceful eyes */}
        <path d="M70 74 Q74 78 78 74" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        <path d="M84 74 Q88 78 92 74" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        <circle cx="68" cy="80" r="2.8" fill="#FE947A" opacity="0.7" />
        <circle cx="94" cy="80" r="2.8" fill="#FE947A" opacity="0.7" />
        {/* Sage Blanket */}
        <path d="M58 92 Q90 86 116 96 L112 110 L62 110 Z" fill="#65A37B" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      </g>
      <text x="116" y="64" fill="#286743" fontSize="14" fontWeight="700" fontFamily="Boogaloo, sans-serif">
        Zzz
      </text>
    </svg>
  );
};

interface StickerIllustrationProps {
  stickerId: StickerIllustrationId;
  locked?: boolean;
  className?: string;
}

/**
 * Collectible 2D storybook stickers for "My Sticker Album".
 * Locked stickers render as clean dark-pastel silhouettes with subtle outline detail.
 */
export const StickerIllustration: React.FC<StickerIllustrationProps> = ({
  stickerId,
  locked = false,
  className = 'w-20 h-20',
}) => {
  const uid = useId().replace(/:/g, '');
  const stroke = locked ? '#8D958E' : OUTLINE;

  const renderStickerArtwork = () => {
    switch (stickerId) {
      case 'golden-lion':
        return (
          <g>
            {/* Fluffy Mane */}
            <g fill={locked ? '#B8BEB8' : '#E38B29'} stroke={stroke} strokeWidth="2.2">
              <circle cx="50" cy="23" r="10" />
              <circle cx="69" cy="29" r="10" />
              <circle cx="77" cy="48" r="10" />
              <circle cx="70" cy="67" r="10" />
              <circle cx="50" cy="75" r="10" />
              <circle cx="30" cy="67" r="10" />
              <circle cx="23" cy="48" r="10" />
              <circle cx="31" cy="29" r="10" />
            </g>
            <circle cx="50" cy="49" r="25" fill={locked ? '#C4CAC4' : '#E38B29'} />
            {/* Gold Ribbon Crown */}
            <polygon
              points="37,24 41,13 50,20 59,13 63,24"
              fill={locked ? '#B8BEB8' : '#F7C948'}
              stroke={stroke}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="50" cy="51" r="20" fill={locked ? '#CFD4CF' : '#FFE07D'} stroke={stroke} strokeWidth="2.2" />
            {!locked && (
              <>
                <ellipse cx="50" cy="57" rx="10" ry="7.5" fill="#FFF8DD" />
                <circle cx="42" cy="47" r="2.8" fill={OUTLINE} />
                <circle cx="58" cy="47" r="2.8" fill={OUTLINE} />
                <circle cx="43" cy="46" r="1" fill="#FFFFFF" />
                <circle cx="59" cy="46" r="1" fill="#FFFFFF" />
                <circle cx="37" cy="55" r="3" fill="#FE947A" opacity="0.65" />
                <circle cx="63" cy="55" r="3" fill="#FE947A" opacity="0.65" />
                <polygon points="46,54 54,54 50,58" fill="#994530" />
                <path d="M45 61 Q50 65 55 61" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
              </>
            )}
          </g>
        );

      case 'astronaut-fox':
        return (
          <g>
            {/* Space Helmet Glass Ring */}
            <circle cx="50" cy="48" r="32" fill={locked ? '#C4CAC4' : '#E2F2FD'} stroke={stroke} strokeWidth="2.4" />
            {/* Space Suit Shoulders */}
            <path d="M27 77 C29 66, 71 66, 73 77 L75 87 L25 87 Z" fill={locked ? '#B8BEB8' : '#FFFFFF'} stroke={stroke} strokeWidth="2.2" />
            {!locked && <rect x="40" y="74" width="20" height="8" rx="3" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.5" />}
            {/* Fox Ears */}
            <polygon points="29,42 32,21 44,34" fill={locked ? '#B8BEB8' : '#F2794B'} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="71,42 68,21 56,34" fill={locked ? '#B8BEB8' : '#F2794B'} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            {/* Fox Head */}
            <ellipse cx="50" cy="50" rx="20" ry="16" fill={locked ? '#CFD4CF' : '#F2794B'} stroke={stroke} strokeWidth="2.2" />
            {!locked && (
              <>
                <path d="M31 52 Q40 48 50 61 Q60 48 69 52 Q64 66 50 66 Q36 66 31 52 Z" fill="#FFFFFF" />
                <circle cx="42" cy="47" r="2.6" fill={OUTLINE} />
                <circle cx="58" cy="47" r="2.6" fill={OUTLINE} />
                <circle cx="43" cy="46" r="0.9" fill="#FFFFFF" />
                <circle cx="59" cy="46" r="0.9" fill="#FFFFFF" />
                <ellipse cx="50" cy="56" rx="3.2" ry="2.2" fill={OUTLINE} />
                <path d="M46 60 Q50 63 54 60" fill="none" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
                {/* Helmet Glint & Stars */}
                <path d="M27 33 Q33 23 44 20" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
                <polygon points="81,22 83,26 87,26.5 84,29 85,33 81,31 77,33 78,29 75,26.5 79,26" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.1" />
              </>
            )}
          </g>
        );

      case 'magic-owl':
        return (
          <g>
            {/* Wizard Hat */}
            <polygon points="50,9 32,33 68,33" fill={locked ? '#B8BEB8' : '#6A5ACD'} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <ellipse cx="50" cy="33" rx="24" ry="5" fill={locked ? '#B8BEB8' : '#4C3FA8'} stroke={stroke} strokeWidth="2" />
            {!locked && (
              <polygon points="50,17 51.8,21 56,21.5 53,24 53.8,28 50,26 46.2,28 47,24 44,21.5 48.2,21" fill="#F7C948" />
            )}
            {/* Owl Body */}
            <ellipse cx="50" cy="58" rx="23" ry="24" fill={locked ? '#CFD4CF' : '#6789AB'} stroke={stroke} strokeWidth="2.2" />
            {!locked && (
              <>
                <ellipse cx="50" cy="69" rx="14" ry="11" fill="#FAF8F5" />
                <circle cx="40" cy="50" r="9" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
                <circle cx="60" cy="50" r="9" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
                <circle cx="40" cy="50" r="3.2" fill={OUTLINE} />
                <circle cx="60" cy="50" r="3.2" fill={OUTLINE} />
                <circle cx="41" cy="49" r="1.1" fill="#FFFFFF" />
                <circle cx="61" cy="49" r="1.1" fill="#FFFFFF" />
                <polygon points="46,56 54,56 50,62" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.5" strokeLinejoin="round" />
                {/* Magic Wand */}
                <line x1="72" y1="68" x2="84" y2="50" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
                <polygon points="85,43 87,47.5 92,48 88.5,51 89.5,56 85,53.5 80.5,56 81.5,51 78,48 83,47.5" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.2" />
              </>
            )}
          </g>
        );

      case 'rainbow-bunny':
        return (
          <g>
            {/* Pastel Rainbow Arc */}
            <path d="M16 74 A34 34 0 0 1 84 74" fill="none" stroke={locked ? '#B8BEB8' : '#FE947A'} strokeWidth="6" strokeLinecap="round" />
            <path d="M22 74 A28 28 0 0 1 78 74" fill="none" stroke={locked ? '#C4CAC4' : '#F7C948'} strokeWidth="6" strokeLinecap="round" />
            <path d="M28 74 A22 22 0 0 1 72 74" fill="none" stroke={locked ? '#CFD4CF' : '#68B3E5'} strokeWidth="6" strokeLinecap="round" />
            {/* Bunny Ears */}
            <ellipse cx="40" cy="27" rx="6.5" ry="15" transform="rotate(-10 40 27)" fill={locked ? '#CFD4CF' : '#FFFFFF'} stroke={stroke} strokeWidth="2.2" />
            <ellipse cx="60" cy="27" rx="6.5" ry="15" transform="rotate(10 60 27)" fill={locked ? '#CFD4CF' : '#FFFFFF'} stroke={stroke} strokeWidth="2.2" />
            {!locked && (
              <>
                <ellipse cx="40" cy="28" rx="3" ry="10" transform="rotate(-10 40 28)" fill="#FFB4B8" />
                <ellipse cx="60" cy="28" rx="3" ry="10" transform="rotate(10 60 28)" fill="#FFB4B8" />
              </>
            )}
            {/* Bunny Head & Body */}
            <ellipse cx="50" cy="73" rx="16" ry="12" fill={locked ? '#CFD4CF' : '#FFFFFF'} stroke={stroke} strokeWidth="2.2" />
            <ellipse cx="50" cy="52" rx="19" ry="16" fill={locked ? '#CFD4CF' : '#FFFFFF'} stroke={stroke} strokeWidth="2.2" />
            {!locked && (
              <>
                <circle cx="38" cy="55" r="3.2" fill="#FFB4B8" opacity="0.8" />
                <circle cx="62" cy="55" r="3.2" fill="#FFB4B8" opacity="0.8" />
                <circle cx="43" cy="50" r="2.5" fill={OUTLINE} />
                <circle cx="57" cy="50" r="2.5" fill={OUTLINE} />
                <polygon points="47,54 53,54 50,57.5" fill="#FE947A" />
                <path d="M46 59 Q50 62 54 59" fill="none" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
              </>
            )}
          </g>
        );

      case 'super-bear':
        return (
          <g>
            {/* Hero Cape */}
            <path d="M27 56 L17 82 L83 82 L73 56 Z" fill={locked ? '#B8BEB8' : '#E35443'} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            {/* Ears */}
            <circle cx="33" cy="27" r="8" fill={locked ? '#C4CAC4' : '#B67D52'} stroke={stroke} strokeWidth="2.2" />
            <circle cx="67" cy="27" r="8" fill={locked ? '#C4CAC4' : '#B67D52'} stroke={stroke} strokeWidth="2.2" />
            {/* Body & Sage Suit */}
            <path d="M31 61 L69 61 L71 84 L29 84 Z" fill={locked ? '#CFD4CF' : '#42815A'} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            {!locked && (
              <polygon points="50,65 52.5,70 58,70.5 54,74 55,79 50,76.5 45,79 46,74 42,70.5 47.5,70" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.2" />
            )}
            {/* Head */}
            <circle cx="50" cy="43" r="21" fill={locked ? '#CFD4CF' : '#B67D52'} stroke={stroke} strokeWidth="2.2" />
            {!locked && (
              <>
                <path d="M31 39 Q40 34 50 40 Q60 34 69 39 Q65 48 50 46 Q35 48 31 39 Z" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.6" />
                <ellipse cx="50" cy="50" rx="10" ry="7.5" fill="#F7E1CA" />
                <circle cx="41" cy="41" r="2.5" fill={OUTLINE} />
                <circle cx="59" cy="41" r="2.5" fill={OUTLINE} />
                <ellipse cx="50" cy="48" rx="3.4" ry="2.4" fill={OUTLINE} />
                <path d="M46 53 Q50 56 54 53" fill="none" stroke={OUTLINE} strokeWidth="1.9" strokeLinecap="round" />
              </>
            )}
          </g>
        );

      case 'crown-dragon':
        return (
          <g>
            {/* Pastel Wings */}
            <path d="M27 56 Q10 42 18 68 Q24 72 32 68 Z" fill={locked ? '#B8BEB8' : '#F7C948'} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <path d="M73 56 Q90 42 82 68 Q76 72 68 68 Z" fill={locked ? '#B8BEB8' : '#F7C948'} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            {/* Royal Crown */}
            <polygon
              points="37,24 41,11 50,19 59,11 63,24"
              fill={locked ? '#B8BEB8' : '#F7C948'}
              stroke={stroke}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Dragon Body & Head */}
            <ellipse cx="50" cy="70" rx="19" ry="16" fill={locked ? '#CFD4CF' : '#65A37B'} stroke={stroke} strokeWidth="2.2" />
            <circle cx="50" cy="46" r="20" fill={locked ? '#CFD4CF' : '#7BC492'} stroke={stroke} strokeWidth="2.2" />
            {!locked && (
              <>
                <ellipse cx="50" cy="73" rx="11" ry="11" fill="#FFF4CC" />
                <ellipse cx="50" cy="53" rx="14" ry="9" fill="#B8DFC4" />
                <circle cx="42" cy="43" r="2.8" fill={OUTLINE} />
                <circle cx="58" cy="43" r="2.8" fill={OUTLINE} />
                <circle cx="43" cy="42" r="1" fill="#FFFFFF" />
                <circle cx="59" cy="42" r="1" fill="#FFFFFF" />
                <circle cx="45" cy="51" r="1.7" fill={OUTLINE} />
                <circle cx="55" cy="51" r="1.7" fill={OUTLINE} />
                <path d="M44 56 Q50 61 56 56" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
                <circle cx="50" cy="18" r="2.5" fill="#FE947A" />
              </>
            )}
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label={locked ? `Locked ${stickerId} sticker silhouette` : `${stickerId} sticker`}
    >
      <defs>
        <radialGradient id={`${uid}-sticker-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={locked ? '#EAE8E5' : '#FFFDF5'} />
        </radialGradient>
      </defs>
      <circle
        cx="50"
        cy="50"
        r="46"
        fill={`url(#${uid}-sticker-glow)`}
        stroke={locked ? '#C0C9BF' : '#FFFFFF'}
        strokeWidth="3"
        strokeDasharray={locked ? '5 4' : undefined}
      />
      <g opacity={locked ? 0.72 : 1}>{renderStickerArtwork()}</g>
    </svg>
  );
};
