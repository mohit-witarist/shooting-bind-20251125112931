import React from 'react';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

function Ground() {
  return (
    <group>
      {/* Main ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[100, 100, 50, 50]} />
        <meshStandardMaterial 
          color="#3d5c3d"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>

      {/* Grid lines for visual reference */}
      <gridHelper args={[100, 50, '#2a4a2a', '#2a4a2a']} position={[0, 0.01, 0]} />

      {/* Boundary walls */}
      <BoundaryWalls />
    </group>
  );
}

function BoundaryWalls() {
  const wallHeight = 5;
  const wallDistance = 50;

  return (
    <group>
      {/* North wall */}
      <mesh position={[0, wallHeight / 2, -wallDistance]} receiveShadow castShadow>
        <boxGeometry args={[100, wallHeight, 1]} />
        <meshStandardMaterial color="#4a4a4a" />
      </mesh>
      {/* South wall */}
      <mesh position={[0, wallHeight / 2, wallDistance]} receiveShadow castShadow>
        <boxGeometry args={[100, wallHeight, 1]} />
        <meshStandardMaterial color="#4a4a4a" />
      </mesh>
      {/* East wall */}
      <mesh position={[wallDistance, wallHeight / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[1, wallHeight, 100]} />
        <meshStandardMaterial color="#4a4a4a" />
      </mesh>
      {/* West wall */}
      <mesh position={[-wallDistance, wallHeight / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[1, wallHeight, 100]} />
        <meshStandardMaterial color="#4a4a4a" />
      </mesh>
    </group>
  );
}

export default Ground;
