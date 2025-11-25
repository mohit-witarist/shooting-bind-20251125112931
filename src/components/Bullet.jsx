import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../stores/gameStore';

function Bullet({ bullet }) {
  const meshRef = useRef();
  const lifeTime = useRef(0);
  const { removeBullet, enemies, damageEnemy } = useGameStore();

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Move bullet
    meshRef.current.position.x += bullet.direction[0] * bullet.speed;
    meshRef.current.position.y += bullet.direction[1] * bullet.speed;
    meshRef.current.position.z += bullet.direction[2] * bullet.speed;

    // Check lifetime
    lifeTime.current += delta;
    if (lifeTime.current > 3) {
      removeBullet(bullet.id);
      return;
    }

    // Check collision with enemies
    const bulletPos = new THREE.Vector3(
      meshRef.current.position.x,
      meshRef.current.position.y,
      meshRef.current.position.z
    );

    for (const enemy of enemies) {
      const enemyPos = new THREE.Vector3(...enemy.position);
      const distance = bulletPos.distanceTo(enemyPos);

      if (distance < 1) {
        damageEnemy(enemy.id, 15);
        removeBullet(bullet.id);
        return;
      }
    }

    // Check if bullet is out of bounds
    if (
      Math.abs(meshRef.current.position.x) > 60 ||
      Math.abs(meshRef.current.position.z) > 60 ||
      meshRef.current.position.y < 0 ||
      meshRef.current.position.y > 50
    ) {
      removeBullet(bullet.id);
    }
  });

  return (
    <mesh ref={meshRef} position={bullet.position}>
      <sphereGeometry args={[0.1, 8, 8]} />
      <meshStandardMaterial 
        color="#ffaa00" 
        emissive="#ff6600" 
        emissiveIntensity={2}
      />
      {/* Trail effect */}
      <pointLight color="#ff6600" intensity={0.5} distance={3} />
    </mesh>
  );
}

export default Bullet;
