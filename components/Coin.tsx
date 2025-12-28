
import React, { useMemo } from 'react';
import { COLS } from '../constants';

interface CoinProps {
  isFlipping: boolean;
  landedIndex: number | null;
}

const Coin: React.FC<CoinProps> = ({ isFlipping, landedIndex }) => {
  const coinPos = useMemo(() => {
    if (landedIndex === null) return { x: '50%', y: '-150%' };
    
    const row = Math.floor(landedIndex / COLS);
    const col = landedIndex % COLS;
    
    // Exact center of each cell in the 4x3 grid
    const x = `${(col * 25) + 12.5}%`;
    const y = `${(row * 33.3) + 16.6}%`;
    
    return { x, y };
  }, [landedIndex]);

  return (
    <div 
      className={`
        absolute top-0 left-0 transition-all duration-[800ms] cubic-bezier(0.34, 1.56, 0.64, 1) z-50
      `}
      style={{
        transform: landedIndex !== null && !isFlipping 
          ? `translate(calc(${coinPos.x} - 50%), calc(${coinPos.y} - 50%))`
          : `translate(calc(50% - 50%), -100%)`,
        opacity: landedIndex !== null || isFlipping ? 1 : 0
      }}
    >
      {/* The Coin Object */}
      <div className={`
        relative w-16 h-16 md:w-20 md:h-20 rounded-full
        bg-gradient-to-tr from-[#8b4513] via-[#daa520] to-[#fff8e1]
        border-[5px] border-[#b8860b]/60 shadow-[0_15px_30px_rgba(0,0,0,0.8),inset_0_2px_4px_rgba(255,255,255,0.4)]
        flex items-center justify-center
        ${isFlipping ? 'animate-[tumble_0.4s_linear_infinite]' : 'animate-land'}
      `}>
        {/* Embossed Detail */}
        <div className="w-[85%] h-[85%] rounded-full border-2 border-black/10 flex items-center justify-center bg-transparent">
          <div className="w-[60%] h-[60%] rounded-full bg-amber-900/5 shadow-inner flex items-center justify-center overflow-hidden">
             <div className="w-full h-full shimmer opacity-30" />
          </div>
        </div>

        {/* Real-time shine overlay */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/30 to-transparent pointer-events-none" />
      </div>

      {/* Dynamic Floor Shadow */}
      <div className={`
        absolute -bottom-6 left-1/2 -translate-x-1/2 h-3 bg-black/50 blur-lg rounded-full transition-all duration-700
        ${isFlipping ? 'w-24 opacity-20' : 'w-12 opacity-60'}
      `} />
      
      <style>{`
        @keyframes tumble {
          0% { transform: rotateY(0deg) rotateX(0deg) scale(2.2); }
          100% { transform: rotateY(360deg) rotateX(180deg) scale(2.2); }
        }
        @keyframes land {
          0% { transform: scale(1.5) translateY(-50px); filter: brightness(1.5); }
          40% { transform: scale(0.9) translateY(0); filter: brightness(1); }
          60% { transform: scale(1.05) translateY(-10px); }
          80% { transform: scale(0.98) translateY(0); }
          100% { transform: scale(1) translateY(0); }
        }
        .animate-land {
          animation: land 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Coin;
