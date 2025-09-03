import React, { useState, useCallback } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import HuntScreen from './components/HuntScreen';
import CompletionScreen from './components/CompletionScreen';
import { GameState } from './types';
import { CLUES } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Welcome);
  const [currentClueIndex, setCurrentClueIndex] = useState(0);

  const startGame = useCallback(() => {
    setCurrentClueIndex(0);
    setGameState(GameState.Hunting);
  }, []);

  const advanceToNextClue = useCallback(() => {
    if (currentClueIndex < CLUES.length - 1) {
      setCurrentClueIndex(prev => prev + 1);
    } else {
      setGameState(GameState.Finished);
    }
  }, [currentClueIndex]);

  const restartGame = useCallback(() => {
    setCurrentClueIndex(0);
    setGameState(GameState.Welcome);
  }, []);

  const renderContent = () => {
    switch (gameState) {
      case GameState.Hunting:
        return (
          <HuntScreen
            clue={CLUES[currentClueIndex]}
            clueNumber={currentClueIndex + 1}
            totalClues={CLUES.length}
            onCorrectAnswer={advanceToNextClue}
          />
        );
      case GameState.Finished:
        return <CompletionScreen onRestart={restartGame} />;
      case GameState.Welcome:
      default:
        return <WelcomeScreen onStart={startGame} />;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans text-osu-gray flex flex-col items-center justify-center">
      <div className="w-full max-w-md h-screen md:h-[800px] md:max-h-[90vh] bg-white shadow-2xl rounded-lg flex flex-col relative overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;