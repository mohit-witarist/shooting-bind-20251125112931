import React, { useRef, useEffect, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../stores/gameStore';

function Player({ controlsRef }) {
  const { camera } = useThree();
  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());
  const moveForward = useRef(false);
  const moveBackward = useRef(false);
  const moveLeft = useRef(false);
  const moveRight = useRef(false);
  const canJump = useRef(true);
  const playerVelocityY = useRef(0);

  const { 
    shoot, 
    addBullet, 
    setPlayerPosition, 
    setPlayerRotation,
    isReloading 
  } = useGameStore();

  const handleShoot = useCallback(() => {
    if (isReloading) return;
    
    const canShoot = shoot();
    if (canShoot) {
      const bulletDirection = new THREE.Vector3(0, 0, -1);
      bulletDirection.applyQuaternion(camera.quaternion);

      addBullet({
        position: [camera.position.x, camera.position.y, camera.position.z],
        direction: [bulletDirection.x, bulletDirection.y, bulletDirection.z],
        speed: 1.5,
      });
    }
  }, [camera, shoot, addBullet, isReloading]);

  useEffect(() => {
    const onKeyDown = (event) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          moveForward.current = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          moveLeft.current = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          moveBackward.current = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          moveRight.current = true;
          break;
        case 'Space':
          if (canJump.current) {
            playerVelocityY.current = 0.15;
            canJump.current = false;
          }
          break;
      }
    };

    const onKeyUp = (event) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          moveForward.current = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          moveLeft.current = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          moveBackward.current = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          moveRight.current = false;
          break;
      }
    };

    const onClick = () => {
      handleShoot();
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('click', onClick);
    };
  }, [handleShoot]);

  useFrame((state, delta) => {
    if (!controlsRef.current?.isLocked) return;

    // Apply gravity
    playerVelocityY.current -= 0.008;
    camera.position.y += playerVelocityY.current;

    // Ground collision
    if (camera.position.y < 1.6) {
      camera.position.y = 1.6;
      playerVelocityY.current = 0;
      canJump.current = true;
    }

    // Movement
    direction.current.z = Number(moveForward.current) - Number(moveBackward.current);
    direction.current.x = Number(moveRight.current) - Number(moveLeft.current);
    direction.current.normalize();

    const speed = 0.15;

    if (moveForward.current || moveBackward.current) {
      velocity.current.z = -direction.current.z * speed;
    } else {
      velocity.current.z = 0;
    }

    if (moveLeft.current || moveRight.current) {
      velocity.current.x = -direction.current.x * speed;
    } else {
      velocity.current.x = 0;
    }

    // Apply movement relative to camera direction
    const forward = new THREE.Vector3(0, 0, velocity.current.z);
    const right = new THREE.Vector3(velocity.current.x, 0, 0);

    forward.applyQuaternion(camera.quaternion);
    right.applyQuaternion(camera.quaternion);

    forward.y = 0;
    right.y = 0;

    camera.position.add(forward);
    camera.position.add(right);

    // Boundary limits
    const boundary = 45;
    camera.position.x = Math.max(-boundary, Math.min(boundary, camera.position.x));
    camera.position.z = Math.max(-boundary, Math.min(boundary, camera.position.z));

    // Update store
    setPlayerPosition([camera.position.x, camera.position.y, camera.position.z]);
    setPlayerRotation([camera.rotation.x, camera.rotation.y, camera.rotation.z]);
  });

  return null;
}

export default Player;
