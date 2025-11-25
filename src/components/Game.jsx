import React, { useRef, useEffect, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sky, PointerLockControls } from '@react-three/drei';
import Player from './Player';
import Ground from './Ground';
import Enemy from './Enemy';
import Bullet from './Bullet';
import Environment from './Environment';
import { useGameStore } from '../stores/gameStore';

function Game() {
  const controlsRef = useRef();
  const { 
    enemies, 
    bullets, 
    spawnEnemy, 
    spawnRate, 
    gameStarted,
    shoot,
    addBullet,
    reload,
    isReloading,
    playerPosition,
    playerRotation
  } = useGameStore();

  // Enemy spawning
  useEffect(() => {
    if (!gameStarted) return;

    const interval = setInterval(() => {
      spawnEnemy();
    }, spawnRate);

    // Spawn initial enemies
    for (let i = 0; i < 3; i++) {
      setTimeout(() => spawnEnemy(), i * 500);
    }

    return () => clearInterval(interval);
  }, [gameStarted, spawnRate, spawnEnemy]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'KeyR' && !isReloading) {
        reload();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [reload, isReloading]);

  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ fov: 75, near: 0.1, far: 1000 }}
        onCreated={({ gl }) => {
          gl.shadowMap.enabled = true;
        }}
      >
        <Sky sunPosition={[100, 20, 100]} />
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[50, 50, 50]}
          intensity={1}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-far={150}
          shadow-camera-left={-50}
          shadow-camera-right={50}
          shadow-camera-top={50}
          shadow-camera-bottom={-50}
        />
        <fog attach="fog" args={['#87CEEB', 30, 100]} />

        <Player controlsRef={controlsRef} />
        <Ground />
        <Environment />

        {enemies.map((enemy) => (
          <Enemy key={enemy.id} enemy={enemy} />
        ))}

        {bullets.map((bullet) => (
          <Bullet key={bullet.id} bullet={bullet} />
        ))}

        <PointerLockControls ref={controlsRef} />
      </Canvas>
    </div>
  );
}

export default Game;
