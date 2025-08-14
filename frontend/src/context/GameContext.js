import React, { createContext, useContext, useReducer } from 'react';

const GameContext = createContext();

const initialState = {
  playerHP: 1,
  bulletCount: 1,
  currentBoss: 0,
  unlockedBosses: 1,
  powerups: [],
  gamePhase: 'menu', // menu, castle, battle, powerup-select, game-over, victory
  score: 0,
  isGameRunning: false
};

const gameReducer = (state, action) => {
  switch (action.type) {
    case 'START_GAME':
      return { ...state, gamePhase: 'castle', isGameRunning: true };
    case 'ENTER_BOSS_BATTLE':
      return { ...state, gamePhase: 'battle', currentBoss: action.bossId };
    case 'BOSS_DEFEATED':
      const newUnlockedBosses = Math.max(state.unlockedBosses, action.bossId + 1);
      const newBulletCount = Math.floor((action.bossId + 1) / 5) + 1;
      return { 
        ...state, 
        gamePhase: 'powerup-select', 
        unlockedBosses: newUnlockedBosses,
        bulletCount: newBulletCount,
        score: state.score + (action.bossId + 1) * 1000
      };
    case 'SELECT_POWERUP':
      return { 
        ...state, 
        powerups: [...state.powerups, action.powerup],
        gamePhase: 'castle'
      };
    case 'PLAYER_DIED':
      return { ...state, gamePhase: 'game-over', playerHP: 0 };
    case 'RESET_GAME':
      return { ...initialState };
    case 'RETURN_TO_CASTLE':
      return { ...state, gamePhase: 'castle' };
    default:
      return state;
  }
};

export const GameProvider = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};