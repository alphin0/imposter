import { useGame } from '../context/GameContext';
import { Users, Eye, RotateCcw } from 'lucide-react';

export const DiscussionScreen = () => {
  const { setGameState, resetGame } = useGame();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 w-full relative animate-bounce-in">
      <div className="z-10 flex flex-col items-center w-full max-w-sm space-y-12">
        
        <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-4">
          <Users size={48} className="text-primary animate-pulse-slow" />
        </div>

        <div className="text-center space-y-4">
          <h1 className="h1 mb-0 text-white">Game Started!</h1>
          <p className="text-muted text-2xl font-bold px-4 leading-tight">
            Time to talk and catch the imposter.
          </p>
        </div>

        <div className="w-full space-y-4 mt-8">
          <button 
            onClick={() => setGameState('RESULT')}
            className="btn btn-primary w-full py-4 text-xl"
          >
            <Eye size={24} />
            Reveal Imposter & Word
          </button>

          <button 
            onClick={resetGame}
            className="btn w-full py-4 text-xl bg-surface-hover text-text border-none shadow-none"
            style={{ boxShadow: '0 6px 0 var(--color-bg)' }}
          >
            <RotateCcw size={24} />
            New Game
          </button>
        </div>
      </div>
    </div>
  );
};
