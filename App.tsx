
import React, { useState, useCallback } from 'react';
import Table from './components/Table';
import Controls from './components/Controls';
import { GRID_NUMBERS } from './constants';

const App: React.FC = () => {
  const [isFlipping, setIsFlipping] = useState(false);
  const [landedIndex, setLandedIndex] = useState<number | null>(null);
  const [history, setHistory] = useState<number[]>([]);

  const tossCoin = useCallback(() => {
    if (isFlipping) return;

    setIsFlipping(true);
    setLandedIndex(null);

    // Simulate flipping time
    setTimeout(() => {
      const resultIndex = Math.floor(Math.random() * GRID_NUMBERS.length);
      setLandedIndex(resultIndex);
      setHistory(prev => [GRID_NUMBERS[resultIndex], ...prev].slice(0, 5));
      setIsFlipping(false);
    }, 1400); // Slightly longer for anticipation
  }, [isFlipping]);

  const resetGame = useCallback(() => {
    setLandedIndex(null);
    setHistory([]);
    setIsFlipping(false);
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#070504] overflow-hidden">
      {/* Master Spotlight */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_45%,rgba(217,119,6,0.12)_0%,transparent_60%)] z-20" />
      
      {/* Atmospheric Fog/Depth */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/80 via-transparent to-black/90 z-20" />
      
      {/* Corner Vignette */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.95)] z-30" />

      <div className="relative z-10 w-full max-w-5xl px-4 flex flex-col items-center">
        <div className="w-full transform transition-transform duration-1000 ease-out translate-y-0 opacity-100">
          <Table 
            isFlipping={isFlipping} 
            landedIndex={landedIndex} 
          />
        </div>
        
        <Controls 
          onToss={tossCoin} 
          onReset={resetGame} 
          isFlipping={isFlipping}
          history={history}
        />
      </div>

      {/* Ground Reflection Vibe */}
      <div className="fixed bottom-0 left-0 w-full h-1/4 bg-gradient-to-t from-black to-transparent pointer-events-none opacity-50 z-0" />
    </div>
  );
};

export default App;
