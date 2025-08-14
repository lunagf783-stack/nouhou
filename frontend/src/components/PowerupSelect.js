import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Zap, Shield, Target, Swords, Eye, Clock, Flame, Snowflake, Star, Crown, Heart, Bomb, Wind, Lightning, Gem } from 'lucide-react';

const PowerupSelect = ({ onComplete }) => {
  const { dispatch } = useGame();
  const [selectedPowerup, setSelectedPowerup] = useState(null);

  // Mock powerups data
  const powerups = [
    { id: 1, name: 'Rapid Fire', description: 'Shoot 2 bullets at once', icon: Zap, color: 'from-yellow-500 to-orange-500' },
    { id: 2, name: 'Shield', description: 'Gain 1 extra HP', icon: Shield, color: 'from-blue-500 to-cyan-500' },
    { id: 3, name: 'Precision', description: 'Bullets pierce through targets', icon: Target, color: 'from-green-500 to-emerald-500' },
    { id: 4, name: 'Double Shot', description: 'Fire bullets in spread pattern', icon: Swords, color: 'from-purple-500 to-pink-500' },
    { id: 5, name: 'Eagle Eye', description: 'Bullets home towards enemies', icon: Eye, color: 'from-red-500 to-rose-500' },
    { id: 6, name: 'Time Slow', description: 'Slow enemy bullets briefly', icon: Clock, color: 'from-indigo-500 to-blue-500' },
    { id: 7, name: 'Fire Bullets', description: 'Bullets deal area damage', icon: Flame, color: 'from-orange-500 to-red-500' },
    { id: 8, name: 'Ice Bullets', description: 'Bullets slow enemies', icon: Snowflake, color: 'from-cyan-500 to-blue-500' },
    { id: 9, name: 'Lucky Star', description: 'Small chance for extra damage', icon: Star, color: 'from-yellow-500 to-amber-500' },
    { id: 10, name: 'Royal Power', description: 'All bullets deal more damage', icon: Crown, color: 'from-gold-500 to-yellow-500' },
    { id: 11, name: 'Life Force', description: 'Regenerate HP on boss kill', icon: Heart, color: 'from-pink-500 to-red-500' },
    { id: 12, name: 'Explosive', description: 'Bullets explode on impact', icon: Bomb, color: 'from-orange-500 to-red-600' },
    { id: 13, name: 'Wind Walker', description: 'Move faster and smoother', icon: Wind, color: 'from-green-400 to-teal-500' },
    { id: 14, name: 'Lightning', description: 'Chain lightning between enemies', icon: Lightning, color: 'from-purple-400 to-indigo-500' },
    { id: 15, name: 'Crystal Power', description: 'Bullets ricochet off walls', icon: Gem, color: 'from-emerald-400 to-cyan-500' }
  ];

  // Randomly select 3 powerups
  const [availablePowerups] = useState(() => {
    const shuffled = [...powerups].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  });

  const selectPowerup = (powerup) => {
    setSelectedPowerup(powerup);
    dispatch({ type: 'SELECT_POWERUP', powerup });
    setTimeout(() => {
      onComplete();
    }, 1000);
  };

  if (selectedPowerup) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 flex items-center justify-center">
        <div className="text-center">
          <div className={`inline-block p-8 rounded-full bg-gradient-to-r ${selectedPowerup.color} mb-6`}>
            <selectedPowerup.icon className="w-16 h-16 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">POWERUP ACQUIRED!</h2>
          <h3 className="text-2xl text-cyan-400 mb-2">{selectedPowerup.name}</h3>
          <p className="text-lg text-gray-300">{selectedPowerup.description}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 flex items-center justify-center p-8">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent mb-4">
          CHOOSE YOUR POWER
        </h1>
        <p className="text-xl text-cyan-300 mb-12">Select one powerup to enhance your abilities</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {availablePowerups.map((powerup) => (
            <Card
              key={powerup.id}
              className="bg-gradient-to-br from-gray-800 to-gray-900 border-cyan-400/50 p-8 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-cyan-400/30 cursor-pointer"
              onClick={() => selectPowerup(powerup)}
            >
              <div className={`inline-block p-6 rounded-full bg-gradient-to-r ${powerup.color} mb-6`}>
                <powerup.icon className="w-12 h-12 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">{powerup.name}</h3>
              <p className="text-gray-300 mb-6">{powerup.description}</p>
              
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold px-8 py-3">
                SELECT
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center text-gray-400">
          <p>Choose wisely - this powerup will help you in future battles</p>
        </div>
      </div>
    </div>
  );
};

export default PowerupSelect;