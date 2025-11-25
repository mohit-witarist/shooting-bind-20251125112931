import { create } from 'zustand';

export const useGameStore = create((set, get) => ({
  // Game state
  gameStarted: false,
  gameOver: false,
  isPaused: false,
  
  // Player stats
  health: 100,
  maxHealth: 100,
  score: 0,
  kills: 0,
  ammo: 30,
  maxAmmo: 30,
  isReloading: false,
  
  // Player position and rotation
  playerPosition: [0, 1.6, 0],
  playerRotation: [0, 0, 0],
  
  // Enemies and bullets
  enemies: [],
  bullets: [],
  enemyIdCounter: 0,
  bulletIdCounter: 0,
  
  // Difficulty
  spawnRate: 3000,
  enemySpeed: 0.02,
  wave: 1,
  
  // Actions
  startGame: () => set({
    gameStarted: true,
    gameOver: false,
    health: 100,
    score: 0,
    kills: 0,
    ammo: 30,
    enemies: [],
    bullets: [],
    wave: 1,
    spawnRate: 3000,
    enemySpeed: 0.02,
  }),
  
  endGame: () => set({ gameOver: true, gameStarted: false }),
  
  takeDamage: (amount) => {
    const newHealth = Math.max(0, get().health - amount);
    set({ health: newHealth });
    if (newHealth <= 0) {
      get().endGame();
    }
  },
  
  heal: (amount) => set((state) => ({
    health: Math.min(state.maxHealth, state.health + amount)
  })),
  
  shoot: () => {
    const state = get();
    if (state.ammo > 0 && !state.isReloading) {
      set({ ammo: state.ammo - 1 });
      return true;
    }
    return false;
  },
  
  reload: () => {
    const state = get();
    if (state.ammo < state.maxAmmo && !state.isReloading) {
      set({ isReloading: true });
      setTimeout(() => {
        set({ ammo: get().maxAmmo, isReloading: false });
      }, 2000);
    }
  },
  
  addScore: (points) => set((state) => ({ score: state.score + points })),
  
  addKill: () => {
    const state = get();
    const newKills = state.kills + 1;
    let newWave = state.wave;
    let newSpawnRate = state.spawnRate;
    let newEnemySpeed = state.enemySpeed;
    
    // Increase difficulty every 5 kills
    if (newKills % 5 === 0) {
      newWave = state.wave + 1;
      newSpawnRate = Math.max(1000, state.spawnRate - 200);
      newEnemySpeed = Math.min(0.08, state.enemySpeed + 0.005);
    }
    
    set({
      kills: newKills,
      wave: newWave,
      spawnRate: newSpawnRate,
      enemySpeed: newEnemySpeed,
    });
  },
  
  spawnEnemy: () => {
    const state = get();
    const angle = Math.random() * Math.PI * 2;
    const distance = 20 + Math.random() * 10;
    const x = Math.cos(angle) * distance;
    const z = Math.sin(angle) * distance;
    
    const newEnemy = {
      id: state.enemyIdCounter,
      position: [x, 0.5, z],
      health: 30 + state.wave * 5,
      maxHealth: 30 + state.wave * 5,
    };
    
    set({
      enemies: [...state.enemies, newEnemy],
      enemyIdCounter: state.enemyIdCounter + 1,
    });
  },
  
  removeEnemy: (id) => set((state) => ({
    enemies: state.enemies.filter((e) => e.id !== id)
  })),
  
  damageEnemy: (id, damage) => {
    const state = get();
    const enemies = state.enemies.map((e) => {
      if (e.id === id) {
        return { ...e, health: e.health - damage };
      }
      return e;
    });
    
    const deadEnemy = enemies.find((e) => e.id === id && e.health <= 0);
    if (deadEnemy) {
      get().addKill();
      get().addScore(100 * state.wave);
      set({ enemies: enemies.filter((e) => e.id !== id) });
    } else {
      set({ enemies });
    }
  },
  
  updateEnemyPosition: (id, position) => set((state) => ({
    enemies: state.enemies.map((e) =>
      e.id === id ? { ...e, position } : e
    )
  })),
  
  addBullet: (bullet) => {
    const state = get();
    set({
      bullets: [...state.bullets, { ...bullet, id: state.bulletIdCounter }],
      bulletIdCounter: state.bulletIdCounter + 1,
    });
  },
  
  removeBullet: (id) => set((state) => ({
    bullets: state.bullets.filter((b) => b.id !== id)
  })),
  
  setPlayerPosition: (position) => set({ playerPosition: position }),
  setPlayerRotation: (rotation) => set({ playerRotation: rotation }),
}));
