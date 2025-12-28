
import React from 'react';
import { GRID_NUMBERS } from '../constants';
import Coin from './Coin';

interface TableProps {
  isFlipping: boolean;
  landedIndex: number | null;
}

const Table: React.FC<TableProps> = ({ isFlipping, landedIndex }) => {
  return (
    <div className="relative group perspective-1000">
      {/* Heavy Mahogany Table Frame */}
      <div className="relative p-10 wood-grain rounded-2xl shadow-[0_60px_100px_-20px_rgba(0,0,0,0.9),0_20px_40px_rgba(0,0,0,0.6),inset_0_2px_4px_rgba(255,255,255,0.05)] border-[16px] border-[#1a0f07]">
        
        {/* Ornamental Brass Corner Bolts */}
        <div className="absolute top-2 left-2 w-3 h-3 rounded-full brass-gradient shadow-md" />
        <div className="absolute top-2 right-2 w-3 h-3 rounded-full brass-gradient shadow-md" />
        <div className="absolute bottom-2 left-2 w-3 h-3 rounded-full brass-gradient shadow-md" />
        <div className="absolute bottom-2 right-2 w-3 h-3 rounded-full brass-gradient shadow-md" />

        {/* Polished Inner Bevel */}
        <div className="absolute inset-2 border-2 border-amber-900/30 rounded-xl pointer-events-none" />

        {/* Play Surface - Deep Hunter Green Felt */}
        <div className="relative bg-[#0b1a13] felt-texture p-8 rounded-lg shadow-[inset_0_10px_30px_rgba(0,0,0,0.8)] overflow-hidden">
          
          {/* Subtle Brass Inlay Grid Lines */}
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <div className="absolute left-1/4 top-0 bottom-0 w-px bg-amber-500" />
            <div className="absolute left-2/4 top-0 bottom-0 w-px bg-amber-500" />
            <div className="absolute left-3/4 top-0 bottom-0 w-px bg-amber-500" />
            <div className="absolute top-1/3 left-0 right-0 h-px bg-amber-500" />
            <div className="absolute top-2/3 left-0 right-0 h-px bg-amber-500" />
          </div>

          {/* Grid Container */}
          <div className="grid grid-cols-4 gap-6 relative z-10">
            {GRID_NUMBERS.map((num, idx) => (
              <div 
                key={num}
                className={`
                  relative h-28 w-24 md:h-36 md:w-32 flex items-center justify-center
                  rounded-lg transition-all duration-700
                  ${landedIndex === idx && !isFlipping 
                    ? 'bg-[#0e241a] shadow-[inset_0_0_20px_rgba(217,119,6,0.1)]' 
                    : 'bg-[#08130f] shadow-[inset_0_4px_12px_rgba(0,0,0,0.7)]'}
                  border border-amber-900/20
                `}
              >
                {/* Brass Recess Border */}
                <div className="absolute inset-1 border border-amber-900/5 rounded-md pointer-events-none" />

                {/* Number - Engraved/Ghosted in Gold */}
                <span className={`
                  text-5xl md:text-6xl font-serif font-bold transition-all duration-700
                  ${landedIndex === idx && !isFlipping 
                    ? 'text-amber-500/60 scale-110 blur-[0.5px]' 
                    : 'text-amber-700/10'}
                  select-none
                `}>
                  {num}
                </span>

                {/* Subtle Cell Highlight */}
                {landedIndex === idx && !isFlipping && (
                  <div className="absolute inset-0 rounded-lg shimmer opacity-20 pointer-events-none" />
                )}
              </div>
            ))}
          </div>

          {/* Animated Coin */}
          <Coin isFlipping={isFlipping} landedIndex={landedIndex} />
          
        </div>

        {/* Dust & Wear Overlay */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/dust.png')]" />
      </div>

      {/* Heavy Shadow Projection */}
      <div className="absolute -bottom-8 left-10 right-10 h-12 bg-black/60 blur-2xl rounded-full -z-10" />
    </div>
  );
};

export default Table;
