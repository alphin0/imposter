import { useGame } from '../context/GameContext';
import { Smartphone } from 'lucide-react';

export const PassPhoneScreen = () => {
  const { players, currentPlayerIndex, setGameState } = useGame();
  const currentPlayer = players[currentPlayerIndex];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 w-full text-center">
      <div className="surface-card p-10 w-full max-w-sm flex flex-col items-center justify-center space-y-8 animate-bounce-in">
        <div className="w-24 h-24 rounded-full bg-surface-hover flex items-center justify-center mb-4">
          <Smartphone size={48} className="text-primary animate-pulse-slow" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-lg text-muted font-bold uppercase tracking-widest">Pass phone to</h2>
          <h1 className="text-5xl font-extrabold text-white">
            {currentPlayer.name}
          </h1>
        </div>

        <button 
          onClick={() => setGameState('REVEAL')}
          className="btn btn-primary w-full py-4 mt-8"
        >
          I'm Ready
        </button>
      </div>
    </div>
  );
};
