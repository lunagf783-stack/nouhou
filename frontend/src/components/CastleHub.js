import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Crown, Skull, Lock, Star } from 'lucide-react';

const CastleHub = () => {
  const navigate = useNavigate();
  const { state } = useGame();
  
  // Mock boss data
  const bosses = [
    { id: 0, name: 'Shadow Knight', difficulty: 1, type: 'knight' },
    { id: 1, name: 'Flame Serpent', difficulty: 2, type: 'dragon' },
    { id: 2, name: 'Ice Golem', difficulty: 3, type: 'golem' },
    { id: 3, name: 'Thunder Bird', difficulty: 4, type: 'bird' },
    { id: 4, name: 'Void Mage', difficulty: 5, type: 'mage' },
    { id: 5, name: 'Crystal Beast', difficulty: 6, type: 'beast' },
    { id: 6, name: 'Death Reaper', difficulty: 7, type: 'reaper' },
    { id: 7, name: 'Lava Titan', difficulty: 8, type: 'titan' },
    { id: 8, name: 'Storm Lord', difficulty: 9, type: 'lord' },
    { id: 9, name: 'Nightmare King', difficulty: 10, type: 'king' },
    { id: 10, name: 'Chaos Dragon', difficulty: 11, type: 'dragon' },
    { id: 11, name: 'Phantom Queen', difficulty: 12, type: 'queen' },
    { id: 12, name: 'Demon Prince', difficulty: 13, type: 'demon' },
    { id: 13, name: 'Void Emperor', difficulty: 14, type: 'emperor' },
    { id: 14, name: 'THE FINAL ONE', difficulty: 15, type: 'final' }
  ];

  const challengeBoss = (bossId) => {
    navigate(`/boss/${bossId}`);
  };

  const getBossIcon = (type) => {
    if (type === 'final') return Crown;
    if (type === 'reaper' || type === 'demon') return Skull;
    return Star;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-black p-8 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent mb-4">
            THE CASTLE
          </h1>
          <div className="flex justify-center items-center gap-8 text-xl">
            <div className="flex items-center gap-2 text-cyan-300">
              <div className="w-4 h-4 bg-cyan-400 rounded-full"></div>
              <span>HP: {state.playerHP}</span>
            </div>
            <div className="flex items-center gap-2 text-yellow-300">
              <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
              <span>Bullets: {state.bulletCount}</span>
            </div>
            <div className="flex items-center gap-2 text-pink-300">
              <Star className="w-4 h-4" />
              <span>Score: {state.score}</span>
            </div>
          </div>
        </div>

        {/* Powerups Display */}
        {state.powerups.length > 0 && (
          <div className="mb-8">
            <h3 className="text-2xl text-cyan-300 mb-4 text-center">Active Powerups</h3>
            <div className="flex justify-center flex-wrap gap-3">
              {state.powerups.map((powerup, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-lg text-white font-medium shadow-lg"
                >
                  {powerup.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Boss Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
          {bosses.map((boss) => {
            const isUnlocked = boss.id < state.unlockedBosses;
            const IconComponent = getBossIcon(boss.type);
            
            return (
              <Card
                key={boss.id}
                className={`relative p-6 transition-all duration-300 transform hover:scale-105 ${
                  isUnlocked 
                    ? 'bg-gradient-to-br from-purple-800 to-blue-800 border-cyan-400 shadow-lg shadow-cyan-400/30 cursor-pointer hover:shadow-xl hover:shadow-cyan-400/50' 
                    : 'bg-gray-800 border-gray-600 opacity-50'
                }`}
                onClick={() => isUnlocked && challengeBoss(boss.id)}
              >
                <div className="text-center">
                  {isUnlocked ? (
                    <IconComponent className="w-12 h-12 mx-auto mb-4 text-cyan-400" />
                  ) : (
                    <Lock className="w-12 h-12 mx-auto mb-4 text-gray-500" />
                  )}
                  
                  <h3 className={`text-lg font-bold mb-2 ${
                    boss.type === 'final' ? 'text-red-400' : 'text-white'
                  }`}>
                    {boss.name}
                  </h3>
                  
                  <div className="flex justify-center mb-4">
                    {[...Array(boss.difficulty)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full mx-1 ${
                          boss.type === 'final' ? 'bg-red-400' : 'bg-yellow-400'
                        }`}
                      ></div>
                    ))}
                  </div>
                  
                  {isUnlocked && (
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold"
                      onClick={(e) => {
                        e.stopPropagation();
                        challengeBoss(boss.id);
                      }}
                    >
                      CHALLENGE
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Return to Menu */}
        <div className="text-center">
          <Button
            onClick={() => navigate('/')}
            variant="outline"
            className="border-gray-400 text-gray-300 hover:bg-gray-400 hover:text-black px-8 py-3"
          >
            RETURN TO MENU
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CastleHub;