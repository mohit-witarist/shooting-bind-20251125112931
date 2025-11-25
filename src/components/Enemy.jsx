import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../stores/gameStore';

function Enemy({ enemy }) {
  const meshRef = useRef();
  const { camera } = useThree();
  const { 
    takeDamage, 
    updateEnemyPosition, 
    enemySpeed,
    playerPosition 
  } = useGameStore();

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Move towards player
    const enemyPos = new THREE.Vector3(...enemy.position);
    const playerPos = new THREE.Vector3(
      camera.position.x,
      0.5,
      camera.position.z
    );

    const direction = playerPos.clone().sub(enemyPos).normalize();
    const newPosition = enemyPos.add(direction.multiplyScalar(enemySpeed));

    meshRef.current.position.copy(newPosition);
    meshRef.current.lookAt(playerPos.x, 0.5, playerPos.z);

    // Update position in store
    updateEnemyPosition(enemy.id, [newPosition.x, newPosition.y, newPosition.z]);

    // Check collision with player
    const distanceToPlayer = newPosition.distanceTo(
      new THREE.Vector3(camera.position.x, 0.5, camera.position.z)
    );

    if (distanceToPlayer < 1.5) {
      takeDamage(10);
      // Push enemy back after hitting
      const pushBack = direction.multiplyScalar(-5);
      newPosition.add(pushBack);
      updateEnemyPosition(enemy.id, [newPosition.x, newPosition.y, newPosition.z]);
    }
  });

  const healthPercentage = enemy.health / enemy.maxHealth;

  return (
    <group ref={meshRef} position={enemy.position}>
      {/* Body */}
      <mesh castShadow>
        <capsuleGeometry args={[0.4, 0.8, 4, 8]} />
        <meshStandardMaterial 
          color={`hsl(0, ${70 * healthPercentage}%, 40%)`}
          roughness={0.7}
        />
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#ff4444" roughness={0.5} />
      </mesh>

      {/* Eyes */}
      <mesh position={[0.1, 0.95, 0.25]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-0.1, 0.95, 0.25]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={0.5} />
      </mesh>

      {/* Health bar */}
      <group position={[0, 1.5, 0]}>
        <mesh>
          <planeGeometry args={[1, 0.1]} />
          <meshBasicMaterial color="#333333" />
        </mesh>
        <mesh position={[(healthPercentage - 1) * 0.5, 0, 0.01]}>
          <planeGeometry args={[healthPercentage, 0.08]} />
          <meshBasicMaterial color={healthPercentage > 0.5 ? '#00ff00' : '#ff0000'} />
        </mesh>
      </group>
    </group>
  );
}

export default Enemy;
