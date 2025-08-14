import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import MainMenu from './components/MainMenu';
import GameScene from './components/GameScene';
import CastleHub from './components/CastleHub';
import { GameProvider } from './context/GameContext';

function App() {
  return (
    <GameProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainMenu />} />
            <Route path="/castle" element={<CastleHub />} />
            <Route path="/boss/:bossId" element={<GameScene />} />
          </Routes>
        </BrowserRouter>
      </div>
    </GameProvider>
  );
}

export default App;