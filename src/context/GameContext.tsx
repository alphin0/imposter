import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { GameState, Player, Category } from '../types';
import { CATEGORIES } from '../constants';

interface GameContextType {
  gameState: GameState;
  setGameState: (state: GameState) => void;
  playersCount: number;
  setPlayersCount: (count: number) => void;
  impostersCount: number;
  setImpostersCount: (count: number) => void;
  categoryName: string;
  setCategoryName: (catName: string) => void;
  players: Player[];
  currentPlayerIndex: number;
  setCurrentPlayerIndex: (index: number) => void;
  secretWord: string;
  startGame: () => void;
  resetGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [gameState, setGameState] = useState<GameState>('SETUP');
  const [playersCount, setPlayersCount] = useState<number>(4);
  const [impostersCount, setImpostersCount] = useState<number>(1);
  const [categoryName, setCategoryName] = useState<string>('Random');
  
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState<number>(0);
  const [secretWord, setSecretWord] = useState<string>('');

  const startGame = () => {
    // Determine category
    let currentCategory: Category;
    if (categoryName === 'Random') {
      currentCategory = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    } else {
      currentCategory = CATEGORIES.find(c => c.name === categoryName) || CATEGORIES[0];
    }

    // Select random word
    const word = currentCategory.words[Math.floor(Math.random() * currentCategory.words.length)];
    setSecretWord(word);

    // Assign roles
    const newPlayers: Player[] = Array.from({ length: playersCount }, (_, i) => ({
      id: i + 1,
      name: `Player ${i + 1}`,
      role: 'Innocent',
      word: word,
    }));

    // Assign imposters randomly
    let impostersAssigned = 0;
    while (impostersAssigned < impostersCount) {
      const randomIndex = Math.floor(Math.random() * playersCount);
      if (newPlayers[randomIndex].role !== 'Imposter') {
        newPlayers[randomIndex].role = 'Imposter';
        newPlayers[randomIndex].word = 'Imposter';
        impostersAssigned++;
      }
    }

    setPlayers(newPlayers);
    setCurrentPlayerIndex(0);
    setGameState('PASS_PHONE');
  };

  const resetGame = () => {
    setGameState('SETUP');
    setPlayers([]);
    setCurrentPlayerIndex(0);
    setSecretWord('');
  };

  return (
    <GameContext.Provider value={{
      gameState, setGameState,
      playersCount, setPlayersCount,
      impostersCount, setImpostersCount,
      categoryName, setCategoryName,
      players,
      currentPlayerIndex, setCurrentPlayerIndex,
      secretWord,
      startGame,
      resetGame
    }}>
      {children}
    </GameContext.Provider>
  );
};
