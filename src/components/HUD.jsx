import React from 'react';
import { Heart, Crosshair, Target, Skull, Loader } from 'lucide-react';
import { useGameStore } from '../stores/gameStore';

function HUD() {
  const { health, maxHealth, ammo, maxAmmo, score, kills, wave, isReloading } = useGameStore();

  const healthPercentage = (health / maxHealth) * 100;
  const healthColor = healthPercentage > 60 ? 'bg-green-500' : healthPercentage > 30 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="fixed inset-0 pointer-events-none">
      {/* Crosshair */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="w-1 h-6 bg-white/80 absolute -top-8 left-1/2 -translate-x-1/2" />
          <div className="w-1 h-6 bg-white/80 absolute top-2 left-1/2 -translate-x-1/2" />
          <div className="w-6 h-1 bg-white/80 absolute top-1/2 -left-8 -translate-y-1/2" />
          <div className="w-6 h-1 bg-white/80 absolute top-1/2 left-2 -translate-y-1/2" />
          <div className="w-2 h-2 bg-red-500 rounded-full" />
        </div>
      </div>

      {/* Top bar - Score and Wave */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-8">
        <div className="bg-black/60 backdrop-blur px-6 py-3 rounded-lg flex items-center gap-3">
          <Target className="text-yellow-500" size={24} />
          <span className="text-white font-bold text-xl">{score}</span>
        </div>
        <div className="bg-black/60 backdrop-blur px-6 py-3 rounded-lg flex items-center gap-3">
          <Skull className="text-purple-500" size={24} />
          <span className="text-white font-bold text-xl">Wave {wave}</span>
        </div>
        <div className="bg-black/60 backdrop-blur px-6 py-3 rounded-lg flex items-center gap-3">
          <Crosshair className="text-red-500" size={24} />
          <span className="text-white font-bold text-xl">{kills} Kills</span>
        </div>
      </div>

      {/* Bottom left - Health */}
      <div className="absolute bottom-8 left-8">
        <div className="bg-black/60 backdrop-blur p-4 rounded-lg">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="text-red-500" size={28} fill="currentColor" />
            <span className="text-white font-bold text-lg">{health}/{maxHealth}</span>
          </div>
          <div className="w-48 h-3 bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`h-full ${healthColor} transition-all duration-300`}
              style={{ width: `${healthPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom right - Ammo */}
      <div className="absolute bottom-8 right-8">
        <div className="bg-black/60 backdrop-blur p-4 rounded-lg">
          <div className="flex items-center gap-3 mb-2">
            {isReloading ? (
              <Loader className="text-yellow-500 animate-spin" size={28} />
            ) : (
              <div className="w-7 h-7 flex items-center justify-center">
                <div className="w-2 h-5 bg-yellow-500 rounded-sm" />
              </div>
            )}
            <span className="text-white font-bold text-lg">
              {isReloading ? 'RELOADING...' : `${ammo}/${maxAmmo}`}
            </span>
          </div>
          <div className="w-48 h-3 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-yellow-500 transition-all duration-150"
              style={{ width: `${(ammo / maxAmmo) * 100}%` }}
            />
          </div>
          <p className="text-gray-400 text-xs mt-1">Press R to reload</p>
        </div>
      </div>

      {/* Low health warning */}
      {health <= 30 && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-full h-full border-8 border-red-500/50 animate-pulse" />
        </div>
      )}
    </div>
  );
}

export default HUD;
