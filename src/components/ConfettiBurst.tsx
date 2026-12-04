import React from 'react';

interface ConfettiBurstProps {
  active: boolean;
  fullScreen?: boolean;
}

const PIECES = [
  { left: '6%', color: '#F7C948', delay: '0ms', size: 10 },
  { left: '14%', color: '#42815A', delay: '60ms', size: 8 },
  { left: '22%', color: '#FE947A', delay: '30ms', size: 11 },
  { left: '30%', color: '#68B3E5', delay: '90ms', size: 9 },
  { left: '38%', color: '#F7C948', delay: '20ms', size: 12 },
  { left: '46%', color: '#286743', delay: '70ms', size: 8 },
  { left: '54%', color: '#FE947A', delay: '40ms', size: 11 },
  { left: '62%', color: '#68B3E5', delay: '100ms', size: 9 },
  { left: '70%', color: '#F7C948', delay: '15ms', size: 11 },
  { left: '78%', color: '#42815A', delay: '120ms', size: 9 },
  { left: '86%', color: '#FE947A', delay: '55ms', size: 10 },
  { left: '94%', color: '#68B3E5', delay: '80ms', size: 10 },
];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ active, fullScreen = false }) => {
  if (!active) return null;

  return (
    <div
      data-testid={fullScreen ? 'fullscreen-confetti' : 'confetti-burst'}
      className={
        fullScreen
          ? 'pointer-events-none fixed inset-0 overflow-hidden z-50'
          : 'pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden z-30'
      }
      aria-hidden="true"
    >
      {PIECES.map((piece, idx) => (
        <span
          key={idx}
          className="absolute top-0 rounded-sm animate-confetti"
          style={{
            left: piece.left,
            width: `${fullScreen ? piece.size + 3 : piece.size}px`,
            height: `${fullScreen ? piece.size + 3 : piece.size}px`,
            backgroundColor: piece.color,
            animationDelay: piece.delay,
          }}
        />
      ))}
    </div>
  );
};
