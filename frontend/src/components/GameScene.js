import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { Button } from './ui/button';
import GameUI from './GameUI';
import PowerupSelect from './PowerupSelect';

const GameScene = () => {
  const { bossId } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useGame();
  const gameRef = useRef(null);
  const [gameState, setGameState] = useState('loading'); // loading, playing, paused, victory, defeat
  const [bossHP, setBossHP] = useState(100);
  const [playerBullets, setPlayerBullets] = useState(state.bulletCount);

  // Mock boss data
  const bossData = {
    0: { name: 'Shadow Knight', maxHP: 50, color: '#6366f1' },
    1: { name: 'Flame Serpent', maxHP: 75, color: '#f59e0b' },
    2: { name: 'Ice Golem', maxHP: 100, color: '#06b6d4' },
    3: { name: 'Thunder Bird', maxHP: 125, color: '#8b5cf6' },
    4: { name: 'Void Mage', maxHP: 150, color: '#ec4899' },
    5: { name: 'Crystal Beast', maxHP: 175, color: '#10b981' },
    6: { name: 'Death Reaper', maxHP: 200, color: '#ef4444' },
    7: { name: 'Lava Titan', maxHP: 250, color: '#f97316' },
    8: { name: 'Storm Lord', maxHP: 300, color: '#3b82f6' },
    9: { name: 'Nightmare King', maxHP: 350, color: '#7c3aed' },
    10: { name: 'Chaos Dragon', maxHP: 400, color: '#dc2626' },
    11: { name: 'Phantom Queen', maxHP: 450, color: '#9333ea' },
    12: { name: 'Demon Prince', maxHP: 500, color: '#be123c' },
    13: { name: 'Void Emperor', maxHP: 600, color: '#1e1b4b' },
    14: { name: 'THE FINAL ONE', maxHP: 1000, color: '#7f1d1d' }
  };

  const currentBoss = bossData[bossId] || bossData[0];

  useEffect(() => {
    // Initialize game
    dispatch({ type: 'ENTER_BOSS_BATTLE', bossId: parseInt(bossId) });
    setBossHP(currentBoss.maxHP);
    setPlayerBullets(state.bulletCount);
    
    // Start game after loading
    setTimeout(() => {
      setGameState('playing');
    }, 1000);
  }, [bossId, dispatch, currentBoss.maxHP, state.bulletCount]);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const canvas = gameRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 1200;
    canvas.height = 800;

    // Game objects
    let player = { x: 600, y: 700, radius: 15 };
    let bullets = [];
    let enemyBullets = [];
    let boss = { 
      x: 600, 
      y: 150, 
      radius: 50, 
      hp: currentBoss.maxHP,
      shootTimer: 0,
      moveTimer: 0
    };

    let keys = {};
    let mouse = { x: 0, y: 0, clicked: false, rightClicked: false };

    // Event listeners
    const handleKeyDown = (e) => { keys[e.key.toLowerCase()] = true; };
    const handleKeyUp = (e) => { keys[e.key.toLowerCase()] = false; };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleMouseDown = (e) => {
      if (e.button === 0) mouse.clicked = true;
      if (e.button === 2) mouse.rightClicked = true;
    };
    const handleMouseUp = (e) => {
      if (e.button === 0) mouse.clicked = false;
      if (e.button === 2) mouse.rightClicked = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    // Game loop
    const gameLoop = () => {
      if (gameState !== 'playing') return;

      // Clear canvas
      ctx.fillStyle = '#000011';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw neon grid background
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 0; i < canvas.height; i += 50) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // Player movement
      if (keys['w'] || keys['arrowup']) player.y = Math.max(player.radius, player.y - 5);
      if (keys['s'] || keys['arrowdown']) player.y = Math.min(canvas.height - player.radius, player.y + 5);
      if (keys['a'] || keys['arrowleft']) player.x = Math.max(player.radius, player.x - 5);
      if (keys['d'] || keys['arrowright']) player.x = Math.min(canvas.width - player.radius, player.x + 5);

      // Player shooting - only allow one bullet at a time to prevent spam
      if (mouse.clicked && playerBullets > 0) {
        const angle = Math.atan2(mouse.y - player.y, mouse.x - player.x);
        bullets.push({
          x: player.x + Math.cos(angle) * (player.radius + 5), // Start bullet outside player
          y: player.y + Math.sin(angle) * (player.radius + 5),
          vx: Math.cos(angle) * 10,
          vy: Math.sin(angle) * 10,
          radius: 5,
          type: 'player' // Mark as player bullet
        });
        setPlayerBullets(prev => prev - 1);
        mouse.clicked = false;
      }

      // Boss AI
      boss.moveTimer++;
      boss.shootTimer++;

      // Boss movement pattern
      if (boss.moveTimer > 60) {
        boss.x += Math.sin(boss.moveTimer * 0.02) * 3;
        boss.x = Math.max(boss.radius, Math.min(canvas.width - boss.radius, boss.x));
      }

      // Boss shooting pattern
      if (boss.shootTimer > 30 + Math.random() * 30) {
        const bulletCount = 3 + Math.floor(parseInt(bossId) / 3);
        for (let i = 0; i < bulletCount; i++) {
          const angle = (Math.PI * 2 / bulletCount) * i + boss.shootTimer * 0.05;
          enemyBullets.push({
            x: boss.x + Math.cos(angle) * (boss.radius + 5), // Start outside boss
            y: boss.y + Math.sin(angle) * (boss.radius + 5),
            vx: Math.cos(angle) * 4,
            vy: Math.sin(angle) * 4,
            radius: 8,
            type: 'enemy' // Mark as enemy bullet
          });
        }
        boss.shootTimer = 0;
      }

      // Update bullets
      bullets = bullets.filter(bullet => {
        bullet.x += bullet.vx;
        bullet.y += bullet.vy;
        return bullet.x > 0 && bullet.x < canvas.width && bullet.y > 0 && bullet.y < canvas.height;
      });

      enemyBullets = enemyBullets.filter(bullet => {
        bullet.x += bullet.vx;
        bullet.y += bullet.vy;
        return bullet.x > 0 && bullet.x < canvas.width && bullet.y > 0 && bullet.y < canvas.height;
      });

      // Collision detection - Player bullets vs Boss
      for (let i = bullets.length - 1; i >= 0; i--) {
        const bullet = bullets[i];
        const dist = Math.sqrt((bullet.x - boss.x) ** 2 + (bullet.y - boss.y) ** 2);
        if (dist < bullet.radius + boss.radius) {
          bullets.splice(i, 1);
          boss.hp -= 10;
          setBossHP(boss.hp);
          
          if (boss.hp <= 0) {
            setGameState('victory');
            dispatch({ type: 'BOSS_DEFEATED', bossId: parseInt(bossId) });
          }
        }
      }

      // Collision detection - Enemy bullets vs Player
      for (let i = enemyBullets.length - 1; i >= 0; i--) {
        const bullet = enemyBullets[i];
        const dist = Math.sqrt((bullet.x - player.x) ** 2 + (bullet.y - player.y) ** 2);
        if (dist < bullet.radius + player.radius) {
          enemyBullets.splice(i, 1); // Remove the enemy bullet that hit
          setGameState('defeat');
          dispatch({ type: 'PLAYER_DIED' });
          break; // Exit loop since player is dead
        }
      }

      // Check if truly out of bullets (wait a moment to let bullets travel)
      if (playerBullets <= 0 && bullets.length === 0 && boss.hp > 0) {
        // Only trigger defeat if player has been out of bullets for a reasonable time
        if (!window.outOfBulletsTimer) {
          window.outOfBulletsTimer = setTimeout(() => {
            if (bullets.length === 0 && boss.hp > 0 && playerBullets <= 0) {
              setGameState('defeat');
              dispatch({ type: 'PLAYER_DIED' });
            }
            window.outOfBulletsTimer = null;
          }, 500); // Wait 500ms to ensure bullets have had time to hit
        }
      } else {
        // Reset timer if player gains bullets or bullets are in flight
        if (window.outOfBulletsTimer) {
          clearTimeout(window.outOfBulletsTimer);
          window.outOfBulletsTimer = null;
        }
      }

      // Draw boss
      ctx.fillStyle = currentBoss.color;
      ctx.shadowColor = currentBoss.color;
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(boss.x, boss.y, boss.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw player
      ctx.fillStyle = '#00ffff';
      ctx.shadowColor = '#00ffff';
      ctx.shadowBlur = 15;
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw bullets
      bullets.forEach(bullet => {
        ctx.fillStyle = '#ffff00';
        ctx.shadowColor = '#ffff00';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(bullet.x, bullet.y, bullet.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      enemyBullets.forEach(bullet => {
        ctx.fillStyle = '#ff0066';
        ctx.shadowColor = '#ff0066';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(bullet.x, bullet.y, bullet.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(gameLoop);
    };

    gameLoop();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mouseup', handleMouseUp);
    };
  }, [gameState, currentBoss, bossId, dispatch, playerBullets]);

  if (gameState === 'victory' && parseInt(bossId) < 14) {
    return <PowerupSelect onComplete={() => navigate('/castle')} />;
  }

  if (gameState === 'victory' && parseInt(bossId) === 14) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-900 via-orange-900 to-red-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-8xl font-bold text-yellow-400 mb-8 animate-pulse">VICTORY!</h1>
          <p className="text-2xl text-white mb-8">You have conquered all bosses!</p>
          <Button onClick={() => navigate('/')} className="bg-yellow-500 hover:bg-yellow-400 text-black">
            RETURN TO MENU
          </Button>
        </div>
      </div>
    );
  }

  if (gameState === 'defeat') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-black to-purple-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-8xl font-bold text-red-400 mb-8">DEFEAT</h1>
          <p className="text-2xl text-white mb-8">You have fallen...</p>
          <div className="space-x-4">
            <Button onClick={() => window.location.reload()} className="bg-red-500 hover:bg-red-400">
              TRY AGAIN
            </Button>
            <Button onClick={() => navigate('/castle')} variant="outline" className="border-gray-400 text-gray-300">
              RETURN TO CASTLE
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <GameUI 
        bossName={currentBoss.name}
        bossHP={bossHP}
        bossMaxHP={currentBoss.maxHP}
        playerBullets={playerBullets}
        playerHP={state.playerHP}
        onPause={() => setGameState('paused')}
      />
      
      <div className="flex-1 flex items-center justify-center">
        {gameState === 'loading' ? (
          <div className="text-center">
            <h2 className="text-4xl text-cyan-400 mb-4 animate-pulse">Preparing Battle...</h2>
            <p className="text-xl text-white">{currentBoss.name}</p>
          </div>
        ) : (
          <canvas
            ref={gameRef}
            className="border-2 border-cyan-400 shadow-lg shadow-cyan-400/30 rounded-lg"
            style={{ maxWidth: '100%', maxHeight: '80vh' }}
          />
        )}
      </div>

      {gameState === 'paused' && (
        <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl text-cyan-400 mb-8">PAUSED</h2>
            <div className="space-x-4">
              <Button onClick={() => setGameState('playing')} className="bg-cyan-500 hover:bg-cyan-400">
                RESUME
              </Button>
              <Button onClick={() => navigate('/castle')} variant="outline">
                RETURN TO CASTLE
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameScene;