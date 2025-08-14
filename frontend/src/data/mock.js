// Mock data for the bullet hell game "Nouhou"

export const BOSSES = [
  {
    id: 0,
    name: 'Shadow Knight',
    difficulty: 1,
    type: 'knight',
    maxHP: 50,
    color: '#6366f1',
    description: 'A dark warrior wielding cursed blades',
    bulletPatterns: ['linear', 'spread']
  },
  {
    id: 1,
    name: 'Flame Serpent',
    difficulty: 2,
    type: 'dragon',
    maxHP: 75,
    color: '#f59e0b',
    description: 'A fiery dragon that breathes molten death',
    bulletPatterns: ['spiral', 'homing']
  },
  {
    id: 2,
    name: 'Ice Golem',
    difficulty: 3,
    type: 'golem',
    maxHP: 100,
    color: '#06b6d4',
    description: 'A frozen giant with crystalline armor',
    bulletPatterns: ['burst', 'wall']
  },
  {
    id: 3,
    name: 'Thunder Bird',
    difficulty: 4,
    type: 'bird',
    maxHP: 125,
    color: '#8b5cf6',
    description: 'An electric avian that commands lightning',
    bulletPatterns: ['zigzag', 'chain']
  },
  {
    id: 4,
    name: 'Void Mage',
    difficulty: 5,
    type: 'mage',
    maxHP: 150,
    color: '#ec4899',
    description: 'A sorcerer who manipulates dark energy',
    bulletPatterns: ['portal', 'void']
  },
  {
    id: 5,
    name: 'Crystal Beast',
    difficulty: 6,
    type: 'beast',
    maxHP: 175,
    color: '#10b981',
    description: 'A creature of living gemstone',
    bulletPatterns: ['reflect', 'prism']
  },
  {
    id: 6,
    name: 'Death Reaper',
    difficulty: 7,
    type: 'reaper',
    maxHP: 200,
    color: '#ef4444',
    description: 'The harvester of souls',
    bulletPatterns: ['scythe', 'soul']
  },
  {
    id: 7,
    name: 'Lava Titan',
    difficulty: 8,
    type: 'titan',
    maxHP: 250,
    color: '#f97316',
    description: 'A colossal being of molten rock',
    bulletPatterns: ['meteor', 'eruption']
  },
  {
    id: 8,
    name: 'Storm Lord',
    difficulty: 9,
    type: 'lord',
    maxHP: 300,
    color: '#3b82f6',
    description: 'Master of wind and tempest',
    bulletPatterns: ['tornado', 'lightning']
  },
  {
    id: 9,
    name: 'Nightmare King',
    difficulty: 10,
    type: 'king',
    maxHP: 350,
    color: '#7c3aed',
    description: 'Ruler of the dream realm',
    bulletPatterns: ['illusion', 'nightmare']
  },
  {
    id: 10,
    name: 'Chaos Dragon',
    difficulty: 11,
    type: 'dragon',
    maxHP: 400,
    color: '#dc2626',
    description: 'An ancient wyrm of pure destruction',
    bulletPatterns: ['chaos', 'dragon']
  },
  {
    id: 11,
    name: 'Phantom Queen',
    difficulty: 12,
    type: 'queen',
    maxHP: 450,
    color: '#9333ea',
    description: 'The ethereal sovereign of spirits',
    bulletPatterns: ['phantom', 'royal']
  },
  {
    id: 12,
    name: 'Demon Prince',
    difficulty: 13,
    type: 'demon',
    maxHP: 500,
    color: '#be123c',
    description: 'Heir to the infernal throne',
    bulletPatterns: ['demonic', 'hellfire']
  },
  {
    id: 13,
    name: 'Void Emperor',
    difficulty: 14,
    type: 'emperor',
    maxHP: 600,
    color: '#1e1b4b',
    description: 'The dark ruler of nothingness',
    bulletPatterns: ['void', 'imperial']
  },
  {
    id: 14,
    name: 'THE FINAL ONE',
    difficulty: 15,
    type: 'final',
    maxHP: 1000,
    color: '#7f1d1d',
    description: 'The ultimate test of your resolve',
    bulletPatterns: ['all', 'final', 'ultimate']
  }
];

export const POWERUPS = [
  {
    id: 1,
    name: 'Rapid Fire',
    description: 'Shoot 2 bullets at once',
    icon: 'Zap',
    color: 'from-yellow-500 to-orange-500',
    effect: 'multishot',
    rarity: 'common'
  },
  {
    id: 2,
    name: 'Shield',
    description: 'Gain 1 extra HP',
    icon: 'Shield',
    color: 'from-blue-500 to-cyan-500',
    effect: 'extra_hp',
    rarity: 'common'
  },
  {
    id: 3,
    name: 'Precision',
    description: 'Bullets pierce through targets',
    icon: 'Target',
    color: 'from-green-500 to-emerald-500',
    effect: 'pierce',
    rarity: 'uncommon'
  },
  {
    id: 4,
    name: 'Double Shot',
    description: 'Fire bullets in spread pattern',
    icon: 'Swords',
    color: 'from-purple-500 to-pink-500',
    effect: 'spread',
    rarity: 'common'
  },
  {
    id: 5,
    name: 'Eagle Eye',
    description: 'Bullets home towards enemies',
    icon: 'Eye',
    color: 'from-red-500 to-rose-500',
    effect: 'homing',
    rarity: 'rare'
  },
  {
    id: 6,
    name: 'Time Slow',
    description: 'Slow enemy bullets briefly',
    icon: 'Clock',
    color: 'from-indigo-500 to-blue-500',
    effect: 'time_slow',
    rarity: 'rare'
  },
  {
    id: 7,
    name: 'Fire Bullets',
    description: 'Bullets deal area damage',
    icon: 'Flame',
    color: 'from-orange-500 to-red-500',
    effect: 'fire_damage',
    rarity: 'uncommon'
  },
  {
    id: 8,
    name: 'Ice Bullets',
    description: 'Bullets slow enemies',
    icon: 'Snowflake',
    color: 'from-cyan-500 to-blue-500',
    effect: 'slow_enemy',
    rarity: 'uncommon'
  },
  {
    id: 9,
    name: 'Lucky Star',
    description: 'Small chance for extra damage',
    icon: 'Star',
    color: 'from-yellow-500 to-amber-500',
    effect: 'critical_chance',
    rarity: 'uncommon'
  },
  {
    id: 10,
    name: 'Royal Power',
    description: 'All bullets deal more damage',
    icon: 'Crown',
    color: 'from-gold-500 to-yellow-500',
    effect: 'damage_boost',
    rarity: 'rare'
  },
  {
    id: 11,
    name: 'Life Force',
    description: 'Regenerate HP on boss kill',
    icon: 'Heart',
    color: 'from-pink-500 to-red-500',
    effect: 'life_steal',
    rarity: 'rare'
  },
  {
    id: 12,
    name: 'Explosive',
    description: 'Bullets explode on impact',
    icon: 'Bomb',
    color: 'from-orange-500 to-red-600',
    effect: 'explosive',
    rarity: 'epic'
  },
  {
    id: 13,
    name: 'Wind Walker',
    description: 'Move faster and smoother',
    icon: 'Wind',
    color: 'from-green-400 to-teal-500',
    effect: 'speed_boost',
    rarity: 'uncommon'
  },
  {
    id: 14,
    name: 'Lightning',
    description: 'Chain lightning between enemies',
    icon: 'Lightning',
    color: 'from-purple-400 to-indigo-500',
    effect: 'chain_lightning',
    rarity: 'epic'
  },
  {
    id: 15,
    name: 'Crystal Power',
    description: 'Bullets ricochet off walls',
    icon: 'Gem',
    color: 'from-emerald-400 to-cyan-500',
    effect: 'ricochet',
    rarity: 'epic'
  }
];

export const GAME_CONFIG = {
  CANVAS_WIDTH: 1200,
  CANVAS_HEIGHT: 800,
  PLAYER_SPEED: 5,
  BULLET_SPEED: 10,
  ENEMY_BULLET_SPEED: 4,
  PLAYER_RADIUS: 15,
  BULLET_RADIUS: 5,
  ENEMY_BULLET_RADIUS: 8,
  BOSS_RADIUS: 50,
  BULLETS_PER_BOSS_INCREMENT: 5, // Extra bullet every 5 bosses
  BASE_BULLETS: 1
};

export const AUDIO_TRACKS = {
  menu: '/audio/menu-theme.mp3',
  battle: '/audio/battle-theme.mp3',
  victory: '/audio/victory.mp3',
  defeat: '/audio/defeat.mp3',
  powerup: '/audio/powerup.mp3',
  shoot: '/audio/shoot.wav',
  hit: '/audio/hit.wav',
  explosion: '/audio/explosion.wav'
};

export const BULLET_PATTERNS = {
  linear: { bullets: 1, spread: 0, speed: 4, frequency: 60 },
  spread: { bullets: 3, spread: 0.5, speed: 4, frequency: 80 },
  spiral: { bullets: 8, spread: 0.785, speed: 3, frequency: 30 },
  burst: { bullets: 12, spread: 0.524, speed: 5, frequency: 120 },
  homing: { bullets: 2, spread: 0.2, speed: 3, frequency: 90, homing: true },
  chaos: { bullets: 15, spread: 0.2, speed: 4, frequency: 40, random: true }
};