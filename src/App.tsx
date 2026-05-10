import { useGame } from './context/GameContext';

import { SetupScreen } from './components/SetupScreen';
import { PassPhoneScreen } from './components/PassPhoneScreen';
import { RevealScreen } from './components/RevealScreen';
import { DiscussionScreen } from './components/DiscussionScreen';
import { ResultScreen } from './components/ResultScreen';

function GameRouter() {
  const { gameState } = useGame();

  switch (gameState) {
    case 'SETUP':
      return <SetupScreen />;
    case 'PASS_PHONE':
      return <PassPhoneScreen />;
    case 'REVEAL':
      return <RevealScreen />;
    case 'DISCUSSION':
      return <DiscussionScreen />;
    case 'RESULT':
      return <ResultScreen />;
    default:
      return <SetupScreen />;
  }
}

export default function App() {
  return (
    <div className="w-full h-full min-h-screen text-text">
      <GameRouter />
    </div>
  );
}
