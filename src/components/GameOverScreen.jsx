import React from 'react';
import { Skull, Trophy, Target, RotateCcw } from 'lucide-react';
import { useGameStore } from '../stores/gameStore';

function GameOverScreen() {
  const { score, kills, wave, startGame } = useGameStore();

  return (
    <div className="w-full h-full bg-gradient-to-b from-red-900/50 via-gray-900 to-black flex flex-col items-center justify-center text-white">
      <div className="text-center mb-8">
        <Skull size={80} className="mx-auto mb-4 text-red-500 animate-pulse" />
        <h1 className="text-6xl font-bold text-red-500 mb-2">GAME OVER</h1>
        <p className="text-gray-400 text-xl">You have been eliminated</p>
      </div>

      <div className="bg-gray-800/80 rounded-xl p-8 mb-8 backdrop-blur">
        <div className="grid grid-cols-3 gap-8 text-center">
          <div>
            <Trophy className="mx-auto mb-2 text-yellow-500" size={40} />
            <p className="text-3xl font-bold text-yellow-500">{score}</p>
            <p className="text-gray-400">Score</p>
          </div>
          <div>
            <Target className="mx-auto mb-2 text-red-500" size={40} />
            <p className="text-3xl font-bold text-red-500">{kills}</p>
            <p className="text-gray-400">Kills</p>
          </div>
          <div>
            <Skull className="mx-auto mb-2 text-purple-500" size={40} />
            <p className="text-3xl font-bold text-purple-500">{wave}</p>
            <p className="text-gray-400">Wave</p>
          </div>
        </div>
      </div>

      <button
        onClick={startGame}
        className="flex items-center gap-3 px-12 py-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg text-2xl font-bold hover:from-green-500 hover:to-emerald-500 transition-all transform hover:scale-105 shadow-lg shadow-green-500/30"
      >
        <RotateCcw size={28} />
        PLAY AGAIN
      </button>
    </div>
  );
}

export default GameOverScreen;
