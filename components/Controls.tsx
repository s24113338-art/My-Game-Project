
import React from 'react';

interface ControlsProps {
  onToss: () => void;
  onReset: () => void;
  isFlipping: boolean;
  history: number[];
}

const Controls: React.FC<ControlsProps> = ({ onToss, onReset, isFlipping, history }) => {
  return (
    <div className="mt-16 w-full flex flex-col items-center gap-12">
      
      {/* Primary Action Zone */}
      <div className="flex gap-8 items-center">
        <button
          onClick={onToss}
          disabled={isFlipping}
          className={`
            relative px-12 py-5 font-serif text-2xl font-bold rounded-xl
            bg-gradient-to-b from-[#b8860b] to-[#78460a]
            text-amber-50 shadow-[0_12px_0_#4a2c06,0_25px_40px_rgba(0,0,0,0.6)]
            active:translate-y-2 active:shadow-[0_4px_0_#4a2c06,0_15px_20px_rgba(0,0,0,0.6)]
            transition-all disabled:opacity-30 disabled:cursor-not-allowed
            hover:brightness-110 group overflow-hidden
          `}
        >
          <span className="relative z-10 uppercase tracking-[0.2em] drop-shadow-md">
            {isFlipping ? 'Flipping...' : 'Toss Coin'}
          </span>
          <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-30 transition-opacity" />
        </button>

        <button
          onClick={onReset}
          disabled={isFlipping}
          className="text-amber-800/40 hover:text-amber-600 uppercase tracking-[0.3em] text-[10px] font-bold transition-all hover:scale-105 active:scale-95"
        >
          Clear Grid
        </button>
      </div>

      {/* History Ribbon */}
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-900/30" />
          <span className="text-amber-900/30 uppercase tracking-[0.4em] text-[10px] font-bold">Chronicle</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-900/30" />
        </div>
        
        <div className="flex gap-4">
          {history.length > 0 ? history.map((val, i) => (
            <div 
              key={`${val}-${i}`}
              className="group relative w-12 h-12 rounded-full border border-amber-900/20 bg-[#0a0806] flex items-center justify-center text-amber-600/80 font-serif font-bold shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)] animate-in fade-in slide-in-from-bottom-2 duration-700"
            >
              <div className="absolute inset-0 rounded-full bg-amber-500/5 opacity-0 group-first:opacity-100" />
              {val}
            </div>
          )) : (
            <div className="h-12 flex items-center italic text-amber-900/10 text-xs tracking-widest uppercase">The ledger is empty</div>
          )}
        </div>
      </div>

    </div>
  );
};

export default Controls;
