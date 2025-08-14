import React from 'react';
import { Button } from './ui/button';
import { Pause, Heart, Target } from 'lucide-react';

const GameUI = ({ bossName, bossHP, bossMaxHP, playerBullets, playerHP, onPause }) => {
  const bossHPPercentage = (bossHP / bossMaxHP) * 100;

  return (
    <div className="relative z-20 p-4 bg-gradient-to-r from-gray-900 via-black to-gray-900 border-b border-cyan-400/30">
      <div className="max-w-7xl mx-auto">
        {/* Top row - Boss info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-cyan-400 mb-2">{bossName}</h2>
            <div className="w-full max-w-md bg-gray-800 rounded-full h-4 border border-red-400/50">
              <div 
                className="bg-gradient-to-r from-red-500 to-red-600 h-full rounded-full transition-all duration-300 shadow-lg shadow-red-500/30"
                style={{ width: `${bossHPPercentage}%` }}
              ></div>
            </div>
            <div className="text-sm text-red-300 mt-1">
              {bossHP} / {bossMaxHP} HP
            </div>
          </div>

          <Button
            onClick={onPause}
            variant="outline"
            size="sm"
            className="border-gray-400 text-gray-300 hover:bg-gray-400 hover:text-black"
          >
            <Pause className="w-4 h-4" />
          </Button>
        </div>

        {/* Bottom row - Player stats */}
        <div className="flex items-center justify-center gap-8">
          <div className="flex items-center gap-2 bg-cyan-900/50 px-4 py-2 rounded-lg border border-cyan-400/50">
            <Heart className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-300 font-semibold">HP: {playerHP}</span>
          </div>
          
          <div className="flex items-center gap-2 bg-yellow-900/50 px-4 py-2 rounded-lg border border-yellow-400/50">
            <Target className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-300 font-semibold">Bullets: {playerBullets}</span>
          </div>

          <div className="text-center">
            <div className="text-sm text-gray-400">Controls</div>
            <div className="text-xs text-gray-500">WASD: Move | Mouse: Aim & Shoot</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameUI;