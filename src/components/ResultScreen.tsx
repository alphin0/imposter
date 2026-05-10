import { useGame } from '../context/GameContext';
import { RotateCcw, Ghost } from 'lucide-react';

export const ResultScreen = () => {
  const { players, secretWord, resetGame } = useGame();
  const imposters = players.filter(p => p.role === 'Imposter');

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 w-full animate-bounce-in">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 surface-card">
          <Ghost size={48} className="text-danger animate-pulse-slow" />
        </div>
        
        <h1 className="text-5xl font-extrabold mb-2 text-danger">
          The Truth
        </h1>
      </div>

      <div className="surface-card w-full max-w-sm space-y-8 mb-12">
        <div className="text-center space-y-2">
          <p className="text-lg text-muted uppercase tracking-widest font-bold">Secret Word</p>
          <p className="font-black text-white whitespace-nowrap tracking-tight" style={{ fontSize: 'clamp(2rem, 10vw, 3rem)' }}>{secretWord}</p>
        </div>

        <div className="w-full h-px bg-surface-hover"></div>

        <div className="space-y-4">
          <p className="text-lg text-muted uppercase tracking-widest font-bold text-center">
            {imposters.length > 1 ? 'Imposters' : 'Imposter'}
          </p>
          <div className="flex flex-col gap-3">
            {imposters.map(imp => (
              <div key={imp.id} className="flex justify-between items-center p-4 rounded-2xl bg-danger/10 border-2 border-danger/20">
                <span className="font-extrabold text-2xl text-danger">{imp.name}</span>
                <span className="text-sm uppercase px-3 py-1.5 bg-danger text-white rounded-lg font-bold">Imposter</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button 
        onClick={resetGame}
        className="btn btn-primary w-full max-w-sm py-4 text-xl flex items-center justify-center gap-2"
      >
        <RotateCcw size={24} />
        Play Again
      </button>
    </div>
  );
};
