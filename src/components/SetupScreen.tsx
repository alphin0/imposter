import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { CATEGORIES } from '../constants';
import { Users, UserX, Minus, Plus } from 'lucide-react';
import { HowToPlayModal } from './HowToPlayModal';

export const SetupScreen = () => {
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  const { 
    playersCount, setPlayersCount, 
    impostersCount, setImpostersCount, 
    categoryName, setCategoryName, 
    startGame
  } = useGame();

  const handlePlayersChange = (delta: number) => {
    const newVal = playersCount + delta;
    if (newVal >= 3 && newVal <= 15) {
      setPlayersCount(newVal);
      // Auto-adjust imposters if max imposters logic requires it
      const maxImposters = Math.max(1, Math.floor(newVal / 2) - 1);
      if (impostersCount > maxImposters) {
        setImpostersCount(maxImposters);
      }
    }
  };

  const handleImpostersChange = (delta: number) => {
    const newVal = impostersCount + delta;
    const maxImposters = Math.max(1, Math.floor(playersCount / 2) - 1);
    if (newVal >= 1 && newVal <= maxImposters) {
      setImpostersCount(newVal);
    }
  };

  const Counter = ({ 
    icon: Icon, label, value, onMinus, onPlus, minDisabled, maxDisabled, colorClass 
  }: {
    icon: any, label: string, value: number, onMinus: () => void, onPlus: () => void, minDisabled: boolean, maxDisabled: boolean, colorClass: string
  }) => (
    <div className="flex flex-col items-center p-6 bg-surface-hover w-full" style={{ borderRadius: '2.5rem' }}>
      <div className="flex items-center gap-2 mb-4">
        <Icon size={20} className={colorClass} />
        <span className="text-muted font-extrabold tracking-widest uppercase text-sm">{label}</span>
      </div>
      <div className="flex items-center justify-between w-full px-2">
        <button 
          onClick={onMinus} 
          disabled={minDisabled}
          className={`w-14 h-14 rounded-full flex items-center justify-center border-none outline-none transition-transform active:scale-90 ${minDisabled ? 'opacity-30 cursor-not-allowed bg-surface' : 'bg-surface cursor-pointer'}`}
        >
          <Minus size={24} className="text-white" />
        </button>
        <span className="text-5xl font-black text-white w-16 text-center">{value}</span>
        <button 
          onClick={onPlus} 
          disabled={maxDisabled}
          className={`w-14 h-14 rounded-full flex items-center justify-center border-none outline-none transition-transform active:scale-90 ${maxDisabled ? 'opacity-30 cursor-not-allowed bg-surface' : 'bg-surface cursor-pointer'}`}
        >
          <Plus size={24} className="text-white" />
        </button>
      </div>
    </div>
  );

  return (
    <>
    <HowToPlayModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    <div className="flex flex-col items-center justify-between min-h-screen p-6 w-full animate-bounce-in" style={{ paddingTop: '4.5rem', paddingBottom: '2.5rem', position: 'relative' }}>
      
      {/* Help button — top-right corner */}
      <button
        onClick={() => setIsHelpOpen(true)}
        aria-label="How to play"
        style={{
          position: 'absolute',
          top: '1.25rem',
          right: '1.25rem',
          width: '2.25rem',
          height: '2.25rem',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.08)',
          border: '1.5px solid rgba(255,255,255,0.15)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1rem',
          fontWeight: 800,
          color: 'rgba(255,255,255,0.55)',
          transition: 'background 0.2s, color 0.2s, transform 0.15s',
          lineHeight: 1,
          zIndex: 10,
        }}
        onPointerDown={e => (e.currentTarget.style.transform = 'scale(0.88)')}
        onPointerUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        onPointerLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
      >
        ?
      </button>

      <div className="text-center space-y-1">
        <h1 className="h1 text-primary mb-0 leading-none">SUS</h1>
        <p className="text-muted font-extrabold tracking-widest uppercase text-sm">Pass. Bluff. Survive.</p>
      </div>

      <div className="w-full max-w-sm space-y-4 my-8">
        
        <Counter 
          icon={Users}
          label="Players"
          value={playersCount}
          onMinus={() => handlePlayersChange(-1)}
          onPlus={() => handlePlayersChange(1)}
          minDisabled={playersCount <= 3}
          maxDisabled={playersCount >= 15}
          colorClass="text-primary"
        />

        <Counter 
          icon={UserX}
          label="Imposters"
          value={impostersCount}
          onMinus={() => handleImpostersChange(-1)}
          onPlus={() => handleImpostersChange(1)}
          minDisabled={impostersCount <= 1}
          maxDisabled={impostersCount >= Math.max(1, Math.floor(playersCount / 2) - 1)}
          colorClass="text-danger"
        />

        <select 
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          className="w-full p-6 bg-surface-hover border-none text-white font-bold text-xl appearance-none outline-none cursor-pointer text-center"
          style={{
            borderRadius: '2.5rem',
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%238F95B2' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 1.5rem center',
            paddingRight: '3.5rem'
          }}
        >
          <option value="Random">🎲 Random Category</option>
          {CATEGORIES.map(cat => (
            <option key={cat.name} value={cat.name}>{cat.name}</option>
          ))}
        </select>

      </div>

      <button 
        onClick={startGame}
        className="btn btn-primary w-full max-w-sm py-5 text-2xl"
      >
        Start Game
      </button>

    </div>
    </>
  );
};
