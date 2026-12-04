import React, { useId } from 'react';
import type { StorySceneId } from '../data/storiesData';

interface StorySceneProps {
  scene: StorySceneId;
  className?: string;
}

const OUTLINE = '#4A3B32';

const MiniBear: React.FC<{ x: number; y: number; wave?: boolean }> = ({ x, y, wave }) => (
  <g transform={`translate(${x}, ${y})`}>
    <g className="animate-mascot-bounce">
      <circle cx="14" cy="14" r="7" fill="#A8744B" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="14" cy="14" r="3.5" fill="#F2CFAF" />
      <circle cx="42" cy="14" r="7" fill="#A8744B" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="42" cy="14" r="3.5" fill="#F2CFAF" />
      <path d="M12 46 L44 46 L46 72 C46 76, 10 76, 10 72 Z" fill="#65A37B" stroke={OUTLINE} strokeWidth="2" />
      <rect x="16" y="38" width="5" height="10" rx="2" fill="#42815A" stroke={OUTLINE} strokeWidth="1.5" />
      <rect x="35" y="38" width="5" height="10" rx="2" fill="#42815A" stroke={OUTLINE} strokeWidth="1.5" />
      <circle cx="28" cy="27" r="17" fill="#A8744B" stroke={OUTLINE} strokeWidth="2" />
      <ellipse cx="28" cy="32" rx="8.5" ry="6" fill="#F6E0CC" />
      <circle cx="21" cy="24" r="2.2" fill={OUTLINE} />
      <circle cx="35" cy="24" r="2.2" fill={OUTLINE} />
      <ellipse cx="28" cy="30" rx="3" ry="2" fill={OUTLINE} />
      <path d="M24 35 Q28 38 32 35" fill="none" stroke={OUTLINE} strokeWidth="1.8" strokeLinecap="round" />
      {wave && (
        <ellipse cx="48" cy="48" rx="5" ry="9" transform="rotate(30 48 48)" fill="#A8744B" stroke={OUTLINE} strokeWidth="2" />
      )}
    </g>
  </g>
);

const MiniBunny: React.FC<{ x: number; y: number; wave?: boolean }> = ({ x, y, wave }) => (
  <g transform={`translate(${x}, ${y})`}>
    <g className="animate-mascot-bounce" style={{ animationDelay: '0.35s' }}>
      <ellipse cx="18" cy="14" rx="5" ry="13" transform="rotate(-10 18 14)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
      <ellipse cx="18" cy="15" rx="2.3" ry="8" transform="rotate(-10 18 15)" fill="#FFB4B8" />
      <ellipse cx="34" cy="14" rx="5" ry="13" transform="rotate(10 34 14)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
      <ellipse cx="34" cy="15" rx="2.3" ry="8" transform="rotate(10 34 15)" fill="#FFB4B8" />
      <ellipse cx="26" cy="56" rx="14" ry="14" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
      <ellipse cx="26" cy="35" rx="16" ry="13" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="15" cy="37" r="2.8" fill="#FFB4B8" opacity="0.8" />
      <circle cx="37" cy="37" r="2.8" fill="#FFB4B8" opacity="0.8" />
      <circle cx="20" cy="33" r="2.1" fill={OUTLINE} />
      <circle cx="32" cy="33" r="2.1" fill={OUTLINE} />
      <polygon points="24,36 28,36 26,39" fill="#FE947A" />
      <path d="M22 41 Q26 44 30 41" fill="none" stroke={OUTLINE} strokeWidth="1.6" strokeLinecap="round" />
      {wave && (
        <g className="animate-mascot-wave">
          <ellipse cx="42" cy="48" rx="4.5" ry="8" transform="rotate(32 42 48)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.8" />
        </g>
      )}
    </g>
  </g>
);

const MiniFox: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <g className="animate-mascot-bounce">
      <path d="M40 62 Q58 55 54 40 Q45 45 38 56 Z" fill="#F2794B" stroke={OUTLINE} strokeWidth="2" />
      <path d="M20 48 L42 48 L44 68 L18 68 Z" fill="#F2794B" stroke={OUTLINE} strokeWidth="2" />
      <ellipse cx="31" cy="58" rx="7" ry="8" fill="#FFFFFF" />
      <polygon points="16,28 19,12 28,22" fill="#F2794B" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <polygon points="46,28 43,12 34,22" fill="#F2794B" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="31" cy="35" rx="17" ry="13" fill="#F2794B" stroke={OUTLINE} strokeWidth="2" />
      <path d="M16 36 Q24 32 31 44 Q38 32 46 36 Q41 48 31 48 Q21 48 16 36 Z" fill="#FFFFFF" />
      <circle cx="25" cy="33" r="2.1" fill={OUTLINE} />
      <circle cx="37" cy="33" r="2.1" fill={OUTLINE} />
      <ellipse cx="31" cy="41" rx="2.6" ry="1.9" fill={OUTLINE} />
      <path d="M27 44 Q31 47 35 44" fill="none" stroke={OUTLINE} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  </g>
);

const MiniLion: React.FC<{ x: number; y: number; wave?: boolean }> = ({ x, y, wave }) => (
  <g transform={`translate(${x}, ${y})`}>
    <g className="animate-mascot-bounce">
      <ellipse cx="28" cy="57" rx="13" ry="12" fill="#FAD477" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="28" cy="29" r="20" fill="#E88635" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="15" cy="14" r="5" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.6" />
      <circle cx="41" cy="14" r="5" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.6" />
      <circle cx="28" cy="30" r="14" fill="#FAD477" stroke={OUTLINE} strokeWidth="1.8" />
      <circle cx="23" cy="28" r="2" fill={OUTLINE} />
      <circle cx="33" cy="28" r="2" fill={OUTLINE} />
      <polygon points="26,32 30,32 28,35" fill={OUTLINE} />
      <path d="M24 37 Q28 40 32 37" fill="none" stroke={OUTLINE} strokeWidth="1.6" strokeLinecap="round" />
      {wave && (
        <ellipse cx="44" cy="49" rx="4.5" ry="7.5" transform="rotate(28 44 49)" fill="#FAD477" stroke={OUTLINE} strokeWidth="1.8" />
      )}
    </g>
  </g>
);

const MiniCat: React.FC<{ x: number; y: number; boots?: boolean }> = ({ x, y, boots }) => (
  <g transform={`translate(${x}, ${y})`}>
    <g className="animate-mascot-bounce">
      <path d="M40 58 Q56 50 52 38" fill="none" stroke="#F4A261" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="27" cy="56" rx="13" ry="13" fill="#F4A261" stroke={OUTLINE} strokeWidth="2" />
      <polygon points="15,24 17,10 25,18" fill="#F4A261" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <polygon points="39,24 37,10 29,18" fill="#F4A261" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="27" cy="30" r="15" fill="#F4A261" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="21" cy="28" r="2" fill={OUTLINE} />
      <circle cx="33" cy="28" r="2" fill={OUTLINE} />
      <polygon points="25,32 29,32 27,34.5" fill="#FFB4B8" />
      <path d="M23 36 Q27 39 31 36" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
      {boots && (
        <>
          <rect x="16" y="64" width="9" height="8" rx="3" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.5" />
          <rect x="29" y="64" width="9" height="8" rx="3" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.5" />
        </>
      )}
    </g>
  </g>
);

const MiniSquirrel: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <g className="animate-mascot-bounce">
      <path d="M40 60 Q62 48 54 24 Q44 26 42 38 Q36 46 38 58 Z" fill="#C97043" stroke={OUTLINE} strokeWidth="2" />
      <ellipse cx="26" cy="54" rx="12" ry="13" fill="#D98254" stroke={OUTLINE} strokeWidth="2" />
      <ellipse cx="24" cy="55" rx="6" ry="8" fill="#FBE6D4" />
      <polygon points="16,22 19,11 25,19" fill="#D98254" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <polygon points="36,22 33,11 27,19" fill="#D98254" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="26" cy="31" r="14" fill="#D98254" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="21" cy="29" r="2" fill={OUTLINE} />
      <circle cx="31" cy="29" r="2" fill={OUTLINE} />
      <ellipse cx="26" cy="33" rx="2.5" ry="1.8" fill={OUTLINE} />
      <path d="M22 37 Q26 40 30 37" fill="none" stroke={OUTLINE} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  </g>
);

const AcornGraphic: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M4 8 C4 3, 18 3, 18 8 Z" fill="#8C5A3C" stroke={OUTLINE} strokeWidth="1.5" />
    <line x1="11" y1="4" x2="11" y2="1" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
    <path d="M5 8 L17 8 C17 16, 13 20, 11 21 C9 20, 5 16, 5 8 Z" fill="#D49A6A" stroke={OUTLINE} strokeWidth="1.5" />
  </g>
);

const ShiningApple: React.FC<{ x: number; y: number; scale?: number; halved?: boolean }> = ({
  x,
  y,
  scale = 1,
  halved = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M18 8 Q20 2 25 2" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
    <ellipse cx="25" cy="6" rx="5" ry="2.8" transform="rotate(-20 25 6)" fill="#65A37B" stroke={OUTLINE} strokeWidth="1.4" />
    <path
      d="M18 11 C9 8, 3 15, 5 25 C7 34, 14 37, 18 35 C22 37, 29 34, 31 25 C33 15, 27 8, 18 11 Z"
      fill="#E35443"
      stroke={OUTLINE}
      strokeWidth="2"
    />
    {halved && <line x1="18" y1="11" x2="18" y2="35" stroke="#FFF4CC" strokeWidth="2.5" strokeDasharray="3 2" />}
    <ellipse cx="11" cy="19" rx="2" ry="4" transform="rotate(18 11 19)" fill="#FFFFFF" opacity="0.6" />
  </g>
);

const StarGraphic: React.FC<{ cx: number; cy: number; r?: number; delay?: string }> = ({
  cx,
  cy,
  r = 11,
  delay = '0s',
}) => {
  const pts = [0, 1, 2, 3, 4]
    .map((i) => {
      const outerA = ((i * 72 - 90) * Math.PI) / 180;
      const innerA = (((i * 72 + 36) - 90) * Math.PI) / 180;
      return `${cx + r * Math.cos(outerA)},${cy + r * Math.sin(outerA)} ${
        cx + r * 0.45 * Math.cos(innerA)
      },${cy + r * 0.45 * Math.sin(innerA)}`;
    })
    .join(' ');
  return (
    <g className="animate-mascot-twinkle" style={{ animationDelay: delay }}>
      <polygon points={pts} fill="#F7C948" stroke={OUTLINE} strokeWidth="1.4" strokeLinejoin="round" />
    </g>
  );
};

export const StoryScene: React.FC<StorySceneProps> = ({
  scene,
  className = 'w-full h-auto block',
}) => {
  const uid = useId().replace(/:/g, '');
  const isNight = scene.startsWith('fox-stars');
  const isRainy = scene.startsWith('mimi-rainy');
  const isAutumn = scene === 'seasons-3';
  const isWinter = scene === 'seasons-4';

  const skyTop = isNight
    ? '#2B4C6F'
    : isRainy
    ? '#B9D6EA'
    : isAutumn
    ? '#FDE4C8'
    : isWinter
    ? '#DCEEF9'
    : '#DFF1FC';
  const skyBottom = isNight ? '#4F77A2' : isRainy ? '#E8F2F8' : '#FAF8F5';
  const groundTop = isNight
    ? '#4F8267'
    : isAutumn
    ? '#E3C08D'
    : isWinter
    ? '#FFFFFF'
    : '#A9DAB7';
  const groundBottom = isNight
    ? '#355E49'
    : isAutumn
    ? '#C89B62'
    : isWinter
    ? '#E6F2FA'
    : '#78B98D';

  const renderSceneContent = () => {
    switch (scene) {
      case 'bear-apple-1':
        return (
          <>
            <circle cx="290" cy="36" r="20" fill="#F7C948" />
            <rect x="44" y="54" width="14" height="72" rx="5" fill="#8C5A3C" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="51" cy="48" r="28" fill="#42815A" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="34" cy="60" r="18" fill="#65A37B" stroke={OUTLINE} strokeWidth="2" />
            <rect x="242" y="60" width="12" height="66" rx="5" fill="#8C5A3C" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="248" cy="46" r="24" fill="#65A37B" stroke={OUTLINE} strokeWidth="2" />
            <MiniBear x={135} y={64} wave />
          </>
        );

      case 'bear-apple-2':
        return (
          <>
            <circle cx="285" cy="34" r="22" fill="#F7C948" />
            <rect x="40" y="62" width="12" height="64" rx="5" fill="#8C5A3C" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="46" cy="52" r="26" fill="#65A37B" stroke={OUTLINE} strokeWidth="2" />
            <MiniBear x={98} y={64} />
            <circle cx="222" cy="110" r="26" fill="#FFF4CC" opacity="0.7" />
            <ShiningApple x={204} y={92} scale={1.1} />
          </>
        );

      case 'bear-apple-3':
        return (
          <>
            <circle cx="55" cy="36" r="18" fill="#F7C948" />
            <MiniBear x={94} y={65} />
            <MiniBunny x={198} y={70} wave />
            <ShiningApple x={156} y={96} scale={0.95} halved />
          </>
        );

      case 'bear-apple-4':
        return (
          <>
            <circle cx="170" cy="36" r="20" fill="#F7C948" />
            <MiniBear x={98} y={65} wave />
            <MiniBunny x={196} y={70} wave />
            <path d="M156 108 L184 108 L180 124 L160 124 Z" fill="#C98A5B" stroke={OUTLINE} strokeWidth="2" />
            <path d="M164 70 C164 64, 170 64, 170 69 C170 64, 176 64, 176 70 C176 76, 170 80, 170 80 C170 80, 164 76, 164 70 Z" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.5" />
          </>
        );

      case 'fox-stars-1':
        return (
          <>
            <path d="M274 26 A16 16 0 1 0 294 48 A13 13 0 1 1 274 26 Z" fill="#FFF4CC" stroke={OUTLINE} strokeWidth="1.6" />
            <MiniFox x={135} y={70} />
          </>
        );

      case 'fox-stars-2':
        return (
          <>
            <path d="M284 26 A15 15 0 1 0 302 46 A12 12 0 1 1 284 26 Z" fill="#FFF4CC" stroke={OUTLINE} strokeWidth="1.6" />
            <StarGraphic cx={82} cy={42} r={12} delay="0s" />
            <StarGraphic cx={168} cy={30} r={13} delay="0.3s" />
            <StarGraphic cx={238} cy={46} r={12} delay="0.6s" />
            <MiniFox x={134} y={70} />
          </>
        );

      case 'fox-stars-3':
        return (
          <>
            <path d="M284 26 A15 15 0 1 0 302 46 A12 12 0 1 1 284 26 Z" fill="#FFF4CC" stroke={OUTLINE} strokeWidth="1.6" />
            <StarGraphic cx={66} cy={42} r={11} delay="0s" />
            <StarGraphic cx={120} cy={28} r={12} delay="0.2s" />
            <StarGraphic cx={176} cy={38} r={12} delay="0.4s" />
            <StarGraphic cx={228} cy={27} r={12} delay="0.6s" />
            <StarGraphic cx={256} cy={56} r={11} delay="0.8s" />
            <MiniFox x={134} y={70} />
          </>
        );

      case 'fox-stars-4':
        return (
          <>
            <path d="M284 26 A16 16 0 1 0 304 48 A13 13 0 1 1 284 26 Z" fill="#FFF4CC" stroke={OUTLINE} strokeWidth="1.6" />
            <StarGraphic cx={70} cy={36} r={10} delay="0s" />
            <StarGraphic cx={125} cy={24} r={11} delay="0.2s" />
            <StarGraphic cx={178} cy={36} r={11} delay="0.4s" />
            <StarGraphic cx={225} cy={26} r={10} delay="0.6s" />
            <StarGraphic cx={260} cy={52} r={10} delay="0.8s" />
            <MiniFox x={134} y={70} />
            <text x="195" y="92" fill="#FFF4CC" fontSize="14" fontWeight="700" fontFamily="Boogaloo, sans-serif">
              1 · 2 · 3 · 4 · 5!
            </text>
          </>
        );

      case 'bunny-sunny-1':
        return (
          <>
            <circle cx="282" cy="40" r="24" fill="#F7C948" stroke={OUTLINE} strokeWidth="2" />
            <MiniBunny x={138} y={66} wave />
            <circle cx="80" cy="134" r="5" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.3" />
            <circle cx="246" cy="136" r="5" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.3" />
          </>
        );

      case 'bunny-sunny-2':
        return (
          <>
            <circle cx="62" cy="36" r="20" fill="#F7C948" />
            <g fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.6">
              <circle cx="140" cy="42" r="14" />
              <circle cx="158" cy="36" r="18" />
              <circle cx="176" cy="42" r="13" />
              <circle cx="256" cy="52" r="12" />
              <circle cx="272" cy="48" r="15" />
              <circle cx="288" cy="53" r="11" />
            </g>
            <MiniBunny x={138} y={68} />
          </>
        );

      case 'bunny-sunny-3':
        return (
          <>
            <path d="M54 114 A116 90 0 0 1 286 114" fill="none" stroke="#FE947A" strokeWidth="8" strokeLinecap="round" />
            <path d="M62 114 A108 82 0 0 1 278 114" fill="none" stroke="#F7C948" strokeWidth="8" strokeLinecap="round" />
            <path d="M70 114 A100 74 0 0 1 270 114" fill="none" stroke="#65A37B" strokeWidth="8" strokeLinecap="round" />
            <path d="M78 114 A92 66 0 0 1 262 114" fill="none" stroke="#68B3E5" strokeWidth="8" strokeLinecap="round" />
            <MiniBunny x={144} y={68} wave />
            <circle cx="78" cy="136" r="6" fill="#E35443" stroke={OUTLINE} strokeWidth="1.4" />
            <circle cx="102" cy="142" r="5" fill="#E35443" stroke={OUTLINE} strokeWidth="1.4" />
            <circle cx="242" cy="138" r="6" fill="#E35443" stroke={OUTLINE} strokeWidth="1.4" />
          </>
        );

      case 'bunny-sunny-4':
        return (
          <>
            <circle cx="62" cy="38" r="19" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.6" />
            <path d="M124 104 A82 62 0 0 1 288 104" fill="none" stroke="#FE947A" strokeWidth="6" strokeLinecap="round" />
            <path d="M130 104 A76 56 0 0 1 282 104" fill="none" stroke="#F7C948" strokeWidth="6" strokeLinecap="round" />
            <path d="M136 104 A70 50 0 0 1 276 104" fill="none" stroke="#68B3E5" strokeWidth="6" strokeLinecap="round" />
            <MiniBunny x={142} y={66} wave />
            <circle cx="72" cy="136" r="5.5" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.3" />
            <circle cx="268" cy="136" r="5.5" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.3" />
          </>
        );

      case 'leo-colors-1':
        return (
          <>
            <circle cx="280" cy="40" r="24" fill="#F7C948" stroke={OUTLINE} strokeWidth="2" />
            <line x1="246" y1="40" x2="236" y2="40" stroke="#F7C948" strokeWidth="3" strokeLinecap="round" />
            <line x1="255" y1="64" x2="248" y2="71" stroke="#F7C948" strokeWidth="3" strokeLinecap="round" />
            <MiniLion x={135} y={66} wave />
          </>
        );

      case 'leo-colors-2':
        return (
          <>
            <circle cx="62" cy="36" r="18" fill="#F7C948" />
            <MiniLion x={102} y={66} />
            <line x1="230" y1="128" x2="230" y2="96" stroke="#286743" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="230" cy="90" r="10" fill="#E35443" stroke={OUTLINE} strokeWidth="1.6" />
            <circle cx="230" cy="90" r="4" fill="#F7C948" />
          </>
        );

      case 'leo-colors-3':
        return (
          <>
            <circle cx="60" cy="34" r="16" fill="#F7C948" />
            <MiniLion x={115} y={66} wave />
            {/* Blue Butterfly */}
            <g className="animate-mascot-bounce">
              <ellipse cx="222" cy="60" rx="10" ry="7" fill="#68B3E5" stroke={OUTLINE} strokeWidth="1.6" />
              <ellipse cx="238" cy="60" rx="10" ry="7" fill="#68B3E5" stroke={OUTLINE} strokeWidth="1.6" />
              <rect x="228" y="54" width="4" height="14" rx="2" fill={OUTLINE} />
            </g>
          </>
        );

      case 'leo-colors-4':
        return (
          <>
            <circle cx="70" cy="116" r="14" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.5" />
            <circle cx="110" cy="126" r="12" fill="#65A37B" stroke={OUTLINE} strokeWidth="1.5" />
            <circle cx="236" cy="126" r="12" fill="#E35443" stroke={OUTLINE} strokeWidth="1.5" />
            <circle cx="272" cy="116" r="14" fill="#68B3E5" stroke={OUTLINE} strokeWidth="1.5" />
            <MiniLion x={142} y={66} wave />
          </>
        );

      case 'mimi-rainy-1':
        return (
          <>
            <g fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.6">
              <circle cx="110" cy="38" r="16" />
              <circle cx="130" cy="32" r="20" />
              <circle cx="152" cy="38" r="15" />
              <circle cx="224" cy="40" r="14" />
              <circle cx="244" cy="35" r="18" />
            </g>
            {[95, 130, 165, 225, 255].map((rx, idx) => (
              <line
                key={rx}
                x1={rx}
                y1={64 + (idx % 2) * 10}
                x2={rx - 4}
                y2={80 + (idx % 2) * 10}
                stroke="#00628D"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            ))}
            <MiniCat x={142} y={68} />
          </>
        );

      case 'mimi-rainy-2':
        return (
          <>
            {[74, 108, 232, 268].map((rx) => (
              <line key={rx} x1={rx} y1="36" x2={rx - 4} y2="54" stroke="#00628D" strokeWidth="2.5" strokeLinecap="round" />
            ))}
            <MiniCat x={142} y={68} boots />
            {/* Coral Umbrella */}
            <path d="M126 68 Q170 28 214 68 Z" fill="#FE947A" stroke={OUTLINE} strokeWidth="2" />
            <line x1="170" y1="68" x2="170" y2="108" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
          </>
        );

      case 'mimi-rainy-3':
        return (
          <>
            <ellipse cx="182" cy="134" rx="46" ry="10" fill="#68B3E5" stroke={OUTLINE} strokeWidth="1.6" />
            <MiniCat x={100} y={68} boots />
            {/* Tiny yellow duck */}
            <g transform="translate(208, 104)">
              <circle cx="14" cy="16" r="10" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.6" />
              <circle cx="20" cy="8" r="7" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.6" />
              <polygon points="26,7 33,9 26,11" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.2" />
            </g>
          </>
        );

      case 'mimi-rainy-4':
        return (
          <>
            <rect x="44" y="34" width="54" height="44" rx="6" fill="#B9D6EA" stroke={OUTLINE} strokeWidth="2" />
            <line x1="71" y1="34" x2="71" y2="78" stroke={OUTLINE} strokeWidth="1.5" />
            <line x1="44" y1="56" x2="98" y2="56" stroke={OUTLINE} strokeWidth="1.5" />
            <MiniCat x={138} y={66} />
            {/* Warm milk mug */}
            <rect x="210" y="106" width="24" height="22" rx="4" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
            <path d="M234 111 C242 111, 242 123, 234 123" fill="none" stroke={OUTLINE} strokeWidth="2" />
          </>
        );

      case 'seasons-1':
        return (
          <>
            <circle cx="282" cy="36" r="18" fill="#F7C948" />
            <rect x="148" y="68" width="16" height="58" rx="5" fill="#8C5A3C" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="156" cy="54" r="32" fill="#88C89E" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="136" cy="48" r="6" fill="#FFB4B8" />
            <circle cx="164" cy="40" r="6" fill="#FFB4B8" />
            <circle cx="174" cy="58" r="6" fill="#FFB4B8" />
            <MiniBunny x={212} y={70} wave />
          </>
        );

      case 'seasons-2':
        return (
          <>
            <circle cx="282" cy="36" r="24" fill="#F7C948" stroke={OUTLINE} strokeWidth="2" />
            <ellipse cx="170" cy="134" rx="88" ry="16" fill="#68B3E5" stroke={OUTLINE} strokeWidth="1.8" />
            <MiniBear x={86} y={66} wave />
          </>
        );

      case 'seasons-3':
        return (
          <>
            <rect x="148" y="68" width="16" height="58" rx="5" fill="#8C5A3C" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="156" cy="54" r="32" fill="#E88635" stroke={OUTLINE} strokeWidth="2" />
            <ellipse cx="96" cy="64" rx="7" ry="4" transform="rotate(25 96 64)" fill="#F7C948" stroke={OUTLINE} strokeWidth="1.3" />
            <ellipse cx="222" cy="76" rx="7" ry="4" transform="rotate(-25 222 76)" fill="#E35443" stroke={OUTLINE} strokeWidth="1.3" />
            <MiniSquirrel x={226} y={70} />
          </>
        );

      case 'seasons-4':
        return (
          <>
            <rect x="148" y="68" width="16" height="58" rx="5" fill="#8C5A3C" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="156" cy="54" r="30" fill="#E6F2FA" stroke={OUTLINE} strokeWidth="2" />
            {[74, 112, 206, 248, 286].map((sx, idx) => (
              <circle
                key={sx}
                cx={sx}
                cy={34 + (idx % 2) * 18}
                r="4.5"
                fill="#FFFFFF"
                stroke="#68B3E5"
                strokeWidth="1.2"
              />
            ))}
            <MiniFox x={212} y={70} />
          </>
        );

      case 'sammy-acorns-1':
        return (
          <>
            <rect x="44" y="48" width="20" height="78" rx="6" fill="#8C5A3C" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="54" cy="40" r="30" fill="#65A37B" stroke={OUTLINE} strokeWidth="2" />
            <MiniSquirrel x={142} y={66} />
            <path d="M210 108 L244 108 L238 128 L216 128 Z" fill="#C98A5B" stroke={OUTLINE} strokeWidth="2" />
          </>
        );

      case 'sammy-acorns-2':
        return (
          <>
            <MiniSquirrel x={86} y={68} />
            {[178, 206, 234, 262].map((ax) => (
              <AcornGraphic key={ax} x={ax} y={114} />
            ))}
          </>
        );

      case 'sammy-acorns-3':
        return (
          <>
            <MiniSquirrel x={76} y={68} />
            {[156, 180, 204, 228, 252, 276].map((ax) => (
              <AcornGraphic key={ax} x={ax} y={114} />
            ))}
          </>
        );

      case 'sammy-acorns-4':
        return (
          <>
            <MiniSquirrel x={106} y={66} />
            <path d="M188 100 L246 100 L238 130 L196 130 Z" fill="#C98A5B" stroke={OUTLINE} strokeWidth="2" />
            <AcornGraphic x={194} y={84} scale={0.95} />
            <AcornGraphic x={210} y={82} scale={0.95} />
            <AcornGraphic x={226} y={84} scale={0.95} />
            <text x="190" y="64" fill="#286743" fontSize="18" fontWeight="700" fontFamily="Boogaloo, sans-serif">
              4 + 6 = 10!
            </text>
          </>
        );

      case 'picnic-1':
        return (
          <>
            <circle cx="282" cy="36" r="20" fill="#F7C948" />
            <polygon points="88,136 252,136 234,116 106,116" fill="#FFE8E1" stroke="#E35443" strokeWidth="2" />
            <MiniBear x={138} y={64} wave />
          </>
        );

      case 'picnic-2':
        return (
          <>
            <polygon points="88,136 252,136 234,116 106,116" fill="#FFE8E1" stroke="#E35443" strokeWidth="2" />
            <MiniBunny x={98} y={66} wave />
            <MiniFox x={188} y={66} />
            <circle cx="170" cy="122" r="7" fill="#E35443" stroke={OUTLINE} strokeWidth="1.5" />
          </>
        );

      case 'picnic-3':
        return (
          <>
            <polygon points="80,136 260,136 242,116 98,116" fill="#FFE8E1" stroke="#E35443" strokeWidth="2" />
            <MiniBear x={80} y={65} />
            <MiniBunny x={144} y={68} />
            <MiniSquirrel x={208} y={66} />
          </>
        );

      case 'picnic-4':
        return (
          <>
            <circle cx="170" cy="34" r="20" fill="#F7C948" />
            <polygon points="78,138 262,138 242,118 98,118" fill="#FFE8E1" stroke="#E35443" strokeWidth="2" />
            <MiniBear x={74} y={65} wave />
            <MiniBunny x={144} y={68} wave />
            <MiniFox x={208} y={66} />
            <path d="M164 52 C164 46, 170 46, 170 51 C170 46, 176 46, 176 52 C176 58, 170 62, 170 62 C170 62, 164 58, 164 52 Z" fill="#FE947A" stroke={OUTLINE} strokeWidth="1.5" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 340 160"
      className={className}
      role="img"
      aria-label={`Storybook scene ${scene}`}
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBottom} />
        </linearGradient>
        <linearGradient id={`${uid}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={groundTop} />
          <stop offset="100%" stopColor={groundBottom} />
        </linearGradient>
      </defs>

      <rect width="340" height="160" rx="18" fill={`url(#${uid}-sky)`} />
      <path d="M0 116 Q105 94 210 112 T340 106 L340 160 L0 160 Z" fill={`url(#${uid}-ground)`} />
      {renderSceneContent()}
    </svg>
  );
};
