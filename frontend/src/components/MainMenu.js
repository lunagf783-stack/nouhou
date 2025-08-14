import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { Button } from './ui/button';

const MainMenu = () => {
  const navigate = useNavigate();
  const { dispatch } = useGame();

  const startGame = () => {
    dispatch({ type: 'START_GAME' });
    navigate('/castle');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 flex items-center justify-center relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-cyan-400 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-48 h-48 bg-pink-400 rounded-full opacity-15 animate-bounce"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-yellow-400 rounded-full opacity-25 animate-ping"></div>
      </div>

      <div className="relative z-10 text-center px-8">
        {/* Game Title */}
        <div className="mb-12">
          <h1 className="text-8xl font-bold bg-gradient-to-r from-cyan-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent mb-4 animate-pulse">
            NOUHOU
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-pink-400 mx-auto rounded-full shadow-lg shadow-cyan-400/50"></div>
        </div>

        {/* Subtitle */}
        <p className="text-xl text-cyan-300 mb-12 font-light tracking-wide">
          Bullet Hell Boss Rush
        </p>

        {/* Menu Buttons */}
        <div className="space-y-6">
          <Button 
            onClick={startGame}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-12 py-4 text-xl font-semibold rounded-lg shadow-lg shadow-cyan-500/30 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-cyan-400/40"
          >
            START GAME
          </Button>
          
          <div className="space-y-3">
            <Button 
              variant="outline"
              className="border-pink-400 text-pink-300 hover:bg-pink-400 hover:text-black px-8 py-3 text-lg font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              CONTROLS
            </Button>
            
            <Button 
              variant="outline"
              className="border-yellow-400 text-yellow-300 hover:bg-yellow-400 hover:text-black px-8 py-3 text-lg font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              CREDITS
            </Button>
          </div>
        </div>

        {/* Controls info */}
        <div className="mt-16 text-sm text-gray-400 space-y-2">
          <p>WASD - Move | Mouse - Aim & Shoot | Right Click - Use Powerup</p>
        </div>
      </div>

      {/* Neon border effect */}
      <div className="absolute inset-0 border-4 border-cyan-400 opacity-20 rounded-lg shadow-inner"></div>
    </div>
  );
};

export default MainMenu;