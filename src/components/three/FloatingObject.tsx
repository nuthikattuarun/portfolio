"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

interface FloatingObjectProps {
  mouse: { x: number; y: number };
}

export function FloatingObject({ mouse }: FloatingObjectProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const innerMeshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Gentle continuous rotation
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.25;

    // Smooth mouse parallax target
    const targetX = (mouse.x * 0.45);
    const targetY = (mouse.y * 0.45);

    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, 0.05);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.05);

    if (innerMeshRef.current) {
      innerMeshRef.current.rotation.x -= delta * 0.3;
      innerMeshRef.current.rotation.y -= delta * 0.35;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.8} floatIntensity={1.2}>
      <group>
        {/* Outer Distorted Torus Knot */}
        <mesh ref={meshRef} castShadow receiveShadow scale={1.2}>
          <torusKnotGeometry args={[1, 0.32, 128, 32]} />
          <MeshDistortMaterial
            color="#2563eb"
            roughness={0.15}
            metalness={0.85}
            distort={0.35}
            speed={1.5}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Inner Glowing Wireframe Core */}
        <mesh ref={innerMeshRef} scale={0.75}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#0891b2"
            emissiveIntensity={0.6}
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>
      </group>
    </Float>
  );
}
