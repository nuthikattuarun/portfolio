"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface PastelShapesProps {
  mouse: { x: number; y: number };
}

export function PastelShapes({ mouse }: PastelShapesProps) {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    // Smooth mouse parallax lerp
    const targetX = mouse.x * 0.5;
    const targetY = mouse.y * 0.5;
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);

    // Individual shape idle rotations
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.3;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.4;
      torusRef.current.rotation.y += delta * 0.2;
    }
    if (cubeRef.current) {
      cubeRef.current.rotation.y += delta * 0.35;
      cubeRef.current.rotation.z += delta * 0.25;
    }
    if (octaRef.current) {
      octaRef.current.rotation.x += delta * 0.25;
      octaRef.current.rotation.y -= delta * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 1. Glossy Soft Lavender Torus (Top Left) */}
      <Float speed={2.2} rotationIntensity={1} floatIntensity={1.5} position={[-2.4, 1.3, -0.5]}>
        <mesh ref={torusRef} scale={0.75}>
          <torusGeometry args={[0.9, 0.32, 32, 64]} />
          <meshPhysicalMaterial
            color="#C7D2FE"
            roughness={0.12}
            metalness={0.1}
            transmission={0.4}
            thickness={1}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
      </Float>

      {/* 2. Glossy Peach Rounded Cube (Top Right) */}
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.3} position={[2.5, 1.4, -0.2]}>
        <mesh ref={cubeRef} scale={0.8}>
          <boxGeometry args={[1.2, 1.2, 1.2]} />
          <meshPhysicalMaterial
            color="#FED7AA"
            roughness={0.15}
            metalness={0.05}
            transmission={0.35}
            thickness={1.2}
            ior={1.4}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
      </Float>

      {/* 3. Mint Glass Sphere with Inner Refraction (Bottom Left) */}
      <Float speed={2.5} rotationIntensity={0.8} floatIntensity={1.8} position={[-2.2, -1.2, 0.2]}>
        <mesh ref={sphereRef} scale={0.7}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshPhysicalMaterial
            color="#A7F3D0"
            roughness={0.08}
            metalness={0.15}
            transmission={0.65}
            thickness={1.5}
            ior={1.52}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>
      </Float>

      {/* 4. Violet Octahedron / Crystal (Bottom Right) */}
      <Float speed={2} rotationIntensity={1.4} floatIntensity={1.2} position={[2.3, -1.3, -0.4]}>
        <mesh ref={octaRef} scale={0.85}>
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#DDD6FE"
            roughness={0.1}
            metalness={0.2}
            transmission={0.5}
            thickness={1.2}
            ior={1.48}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
      </Float>

      {/* 5. Center Soft Studio Glow Element (Floating Orbit Knot Behind) */}
      <Float speed={1.5} rotationIntensity={0.6} floatIntensity={0.8} position={[0, 0, -1.5]}>
        <mesh scale={1.1}>
          <torusKnotGeometry args={[1.3, 0.22, 100, 24]} />
          <meshPhysicalMaterial
            color="#E0E7FF"
            roughness={0.2}
            metalness={0.1}
            transmission={0.5}
            thickness={0.8}
            ior={1.35}
            transparent
            opacity={0.65}
          />
        </mesh>
      </Float>
    </group>
  );
}
