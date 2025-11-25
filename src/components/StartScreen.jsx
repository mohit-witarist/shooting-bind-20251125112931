import React from 'react';
import { Crosshair, Target, Heart, Zap } from 'lucide-react';
import { useGameStore } from '../stores/gameStore';

function StartScreen() {
  const startGame = useGameStore((state) => state.startGame);

  return (
    <div className="w-full h-full bg-gradient-to-b from-gray-900 via-gray-800 to-black flex flex-col items-center justify-center text-white">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-4 mb-4">
          <Crosshair size={64} className="text-red-500 animate-pulse" />
        </div>
        <h1 className="text-6xl font-bold mb-2 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
          INFINITE SHOOTER
        </h1>
        <p className="text-gray-400 text-xl">Survive the endless waves</p>
      </div>

      <button
        onClick={startGame}
        className="px-12 py-4 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg text-2xl font-bold hover:from-red-500 hover:to-orange-500 transition-all transform hover:scale-105 shadow-lg shadow-red-500/30 mb-12"
      >
        START GAME
      </button>

      <div className="grid grid-cols-3 gap-8 text-center">
        <div className="flex flex-col items-center gap-2">
          <Target className="text-yellow-500" size={32} />
          <p className="text-gray-300">WASD to Move</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Crosshair className="text-red-500" size={32} />
          <p className="text-gray-300">Click to Shoot</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Zap className="text-blue-500" size={32} />
          <p className="text-gray-300">R to Reload</p>
        </div>
      </div>

      <div className="mt-8 text-gray-500 text-sm">
        <p>Click the game to enable controls • ESC to release mouse</p>
      </div>
    </div>
  );
}

export default StartScreen;
