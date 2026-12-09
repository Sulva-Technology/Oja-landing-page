'use client';

import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Preload, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

const COLORS = ['#028090', '#00A896', '#F9A826'];
const SHAPE_COUNT = 20;

function generateShapes() {
  return Array.from({ length: SHAPE_COUNT }).map(() => {
    const isTorus = Math.random() > 0.7;
    return {
      isTorus,
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10 - 5
      ),
      rotation: new THREE.Euler(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      ),
      scale: Math.random() * 0.8 + 0.4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      speed: Math.random() * 0.5 + 0.1,
      offset: Math.random() * Math.PI * 2,
      basePosition: new THREE.Vector3()
    };
  });
}

function Scene() {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef(new THREE.Vector2(0, 0));
  const targetPointer = useRef(new THREE.Vector2(0, 0));
  
  // Initialize shapes once
  const [shapes] = useState(() => generateShapes());

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetPointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        targetPointer.current.x = THREE.MathUtils.clamp(e.gamma / 45, -1, 1);
        targetPointer.current.y = THREE.MathUtils.clamp(-(e.beta - 45) / 45, -1, 1);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('deviceorientation', handleOrientation);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  // Store the initial base positions after first render for the repel effect
  useEffect(() => {
    if (!group.current) return;
    group.current.children.forEach((child, i) => {
      shapes[i].basePosition.copy(child.position);
    });
  }, [shapes]);

  useFrame((state, delta) => {
    if (!group.current) return;

    pointer.current.lerp(targetPointer.current, 0.05);

    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, pointer.current.x * 2, 0.05);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, pointer.current.y * 2, 0.05);

    group.current.rotation.y += delta * 0.05;
    group.current.rotation.x += delta * 0.02;

    const time = state.clock.elapsedTime;

    group.current.children.forEach((child, i) => {
      const shape = shapes[i];
      
      const childWorldPos = child.getWorldPosition(new THREE.Vector3());
      const pointerWorldPos = new THREE.Vector3(pointer.current.x * 8, pointer.current.y * 5, childWorldPos.z);
      
      const distance = childWorldPos.distanceTo(pointerWorldPos);
      const repelRadius = 3;

      let targetPosition = shape.basePosition.clone();
      
      targetPosition.y += Math.sin(time * shape.speed + shape.offset) * 0.5;
      targetPosition.x += Math.cos(time * shape.speed * 0.8 + shape.offset) * 0.5;

      if (distance < repelRadius) {
        const force = (repelRadius - distance) / repelRadius;
        const pushDir = childWorldPos.clone().sub(pointerWorldPos).normalize();
        targetPosition.add(pushDir.multiplyScalar(force * 2));
      }

      child.position.lerp(targetPosition, 0.1);
      
      child.rotation.x += delta * shape.speed;
      child.rotation.y += delta * shape.speed * 0.5;
    });
  });

  return (
    <group ref={group}>
      {shapes.map((shape, i) => (
        <mesh
          key={i}
          position={shape.position}
          rotation={shape.rotation}
          scale={shape.scale}
        >
          {shape.isTorus ? (
            <torusGeometry args={[1, 0.3, 16, 32]} />
          ) : (
            <sphereGeometry args={[1, 32, 32]} />
          )}
          <MeshTransmissionMaterial
            color={shape.color}
            backside
            backsideThickness={2}
            thickness={2}
            chromaticAberration={0.05}
            anisotropy={0.1}
            clearcoat={1}
            clearcoatRoughness={0.1}
            roughness={0.1}
            transmission={1}
            ior={1.5}
            resolution={128}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function Hero3D() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  if (prefersReducedMotion) {
    return (
      <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full border-4 border-oja-primary blur-[2px] -translate-x-20" />
        <div className="absolute w-96 h-96 rounded-full border-4 border-oja-secondary blur-[2px] translate-x-20" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none z-0 opacity-80" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 45 }}
        dpr={[1, 2]} 
        performance={{ min: 0.5 }} 
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.9} />
          <hemisphereLight args={['#ffffff', '#00A896', 0.8]} />
          <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
          <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#00A896" />
          <pointLight position={[0, -5, 10]} intensity={1} color="#F9A826" distance={20} />
          
          <Scene />
          
          {/* No <Environment>: drei's presets download an HDR file from a third-party CDN, which our CSP (rightly) blocks and which would make the page depend on someone else's server. Local lights above are enough. */}
          <Preload all />
        </Suspense>
      </Canvas>
      
      <div className="absolute inset-0 bg-gradient-to-b from-oja-dark/60 via-oja-dark/40 to-oja-dark/80" />
    </div>
  );
}
