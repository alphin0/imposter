import { useState, useRef, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { Fingerprint } from 'lucide-react';

export const RevealScreen = () => {
  const { 
    players, 
    currentPlayerIndex, 
    setCurrentPlayerIndex, 
    setGameState 
  } = useGame();
  
  const [isRevealed, setIsRevealed] = useState(false);
  const currentPlayer = players[currentPlayerIndex];
  const isImposter = currentPlayer.role === 'Imposter';
  const holdTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerHaptic = (pattern: number | number[]) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    triggerHaptic(50);
    holdTimeoutRef.current = setTimeout(() => {
      setIsRevealed(true);
      triggerHaptic([50, 100, 50]);
    }, 400);
  };

  const handlePointerUp = () => {
    if (holdTimeoutRef.current) clearTimeout(holdTimeoutRef.current);
    if (isRevealed) {
      setIsRevealed(false);
    }
  };

  useEffect(() => {
    return () => {
      if (holdTimeoutRef.current) clearTimeout(holdTimeoutRef.current);
    };
  }, []);

  const handleNext = () => {
    if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(currentPlayerIndex + 1);
      setGameState('PASS_PHONE');
    } else {
      setGameState('DISCUSSION');
    }
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-screen p-6 w-full py-12 animate-bounce-in">
      <div className="text-center space-y-1">
        <h2 className="text-muted text-lg font-bold uppercase tracking-wider">Player</h2>
        <h1 className="text-4xl font-extrabold">{currentPlayer.name}</h1>
      </div>

      <div 
        className={`flip-card ${isRevealed ? 'flipped' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div className="flip-card-inner">
          <div className="flip-card-front">
            <Fingerprint size={80} className={`text-muted mb-6 ${!isRevealed ? 'animate-pulse-slow' : ''}`} />
            <h3 className="text-3xl font-extrabold mb-2">Hold to Reveal</h3>
            <p className="text-muted text-lg px-4 font-medium">Keep finger pressed</p>
          </div>
          <div className={`flip-card-back ${isImposter ? 'imposter' : ''}`}>
            <h2 className="text-xl font-bold opacity-90 uppercase tracking-widest mb-4">
              {isImposter ? 'You are the' : 'The word is'}
            </h2>
            <h1 className="text-4xl font-black mb-8 px-2 whitespace-nowrap tracking-tight" style={{ fontSize: 'clamp(1.5rem, 8vw, 3rem)' }}>
              {currentPlayer.word}
            </h1>
            <p className="text-lg font-bold opacity-90">
              {isImposter ? 'Blend in!' : 'Find the Imposter!'}
            </p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-sm mt-8">
        <button 
          onClick={handleNext}
          className="btn btn-primary w-full py-4 text-xl"
          disabled={isRevealed}
        >
          {currentPlayerIndex < players.length - 1 ? 'Hide & Pass' : 'Start Discussion'}
        </button>
      </div>
    </div>
  );
};
