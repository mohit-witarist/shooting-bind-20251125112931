import React, { useMemo } from 'react';
import * as THREE from 'three';

function Environment() {
  const obstacles = useMemo(() => {
    const items = [];
    
    // Create scattered crates/boxes
    for (let i = 0; i < 20; i++) {
      const x = (Math.random() - 0.5) * 80;
      const z = (Math.random() - 0.5) * 80;
      const size = 1 + Math.random() * 2;
      
      // Avoid spawning too close to player start
      if (Math.abs(x) < 5 && Math.abs(z) < 5) continue;
      
      items.push({
        id: `crate-${i}`,
        position: [x, size / 2, z],
        size: [size, size, size],
        color: `hsl(30, 40%, ${20 + Math.random() * 20}%)`,
      });
    }

    // Create some pillars
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const distance = 25;
      const x = Math.cos(angle) * distance;
      const z = Math.sin(angle) * distance;
      
      items.push({
        id: `pillar-${i}`,
        position: [x, 3, z],
        size: [2, 6, 2],
        color: '#5a5a5a',
        isPillar: true,
      });
    }

    return items;
  }, []);

  return (
    <group>
      {obstacles.map((obstacle) => (
        <mesh
          key={obstacle.id}
          position={obstacle.position}
          castShadow
          receiveShadow
        >
          <boxGeometry args={obstacle.size} />
          <meshStandardMaterial 
            color={obstacle.color} 
            roughness={0.8}
          />
        </mesh>
      ))}

      {/* Decorative elements */}
      <Trees />
    </group>
  );
}

function Trees() {
  const trees = useMemo(() => {
    const items = [];
    
    for (let i = 0; i < 15; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 35 + Math.random() * 10;
      const x = Math.cos(angle) * distance;
      const z = Math.sin(angle) * distance;
      const height = 4 + Math.random() * 3;
      
      items.push({
        id: `tree-${i}`,
        position: [x, 0, z],
        height,
      });
    }
    
    return items;
  }, []);

  return (
    <group>
      {trees.map((tree) => (
        <group key={tree.id} position={tree.position}>
          {/* Trunk */}
          <mesh position={[0, tree.height / 2, 0]} castShadow>
            <cylinderGeometry args={[0.3, 0.4, tree.height, 8]} />
            <meshStandardMaterial color="#4a3728" roughness={0.9} />
          </mesh>
          {/* Foliage */}
          <mesh position={[0, tree.height + 1.5, 0]} castShadow>
            <coneGeometry args={[2.5, 4, 8]} />
            <meshStandardMaterial color="#2d5a2d" roughness={0.8} />
          </mesh>
          <mesh position={[0, tree.height + 3.5, 0]} castShadow>
            <coneGeometry args={[1.8, 3, 8]} />
            <meshStandardMaterial color="#2d6a2d" roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default Environment;
