"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function OrbitScene() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ring1.current) ring1.current.rotation.x += delta * 0.4;
    if (ring2.current) ring2.current.rotation.y += delta * 0.5;
    if (core.current) core.current.rotation.z += delta * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
      <group scale={1.1}>
        {/* Central Pastel Core */}
        <mesh ref={core}>
          <sphereGeometry args={[0.9, 32, 32]} />
          <meshPhysicalMaterial
            color="#8B5CF6"
            roughness={0.1}
            metalness={0.2}
            transmission={0.4}
            thickness={1}
            clearcoat={1}
          />
        </mesh>

        {/* Outer Ring 1 */}
        <mesh ref={ring1}>
          <torusGeometry args={[1.5, 0.08, 16, 64]} />
          <meshStandardMaterial color="#5B5CF0" roughness={0.2} metalness={0.8} />
        </mesh>

        {/* Outer Ring 2 */}
        <mesh ref={ring2} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.8, 0.06, 16, 64]} />
          <meshStandardMaterial color="#FF7A59" roughness={0.3} metalness={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

export function TechOrbit() {
  return (
    <div className="w-full h-full min-h-[220px] relative flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 8, 5]} intensity={1.4} color="#ffffff" />
        <pointLight position={[-4, -4, 4]} intensity={1} color="#C7D2FE" />
        <OrbitScene />
      </Canvas>
    </div>
  );
}
