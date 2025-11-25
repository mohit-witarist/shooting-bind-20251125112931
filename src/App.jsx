import React from 'react';
import Game from './components/Game';
import HUD from './components/HUD';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';
import { useGameStore } from './stores/gameStore';

function App() {
  const { gameStarted, gameOver } = useGameStore();

  return (
    <div className="w-full h-full relative">
      {!gameStarted && !gameOver && <StartScreen />}
      {gameOver && <GameOverScreen />}
      {gameStarted && (
        <>
          <Game />
          <HUD />
        </>
      )}
    </div>
  );
}

export default App;
