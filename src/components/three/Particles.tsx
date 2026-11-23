"use client";

import { Sparkles } from "@react-three/drei";

export function SceneParticles() {
  return (
    <Sparkles
      count={45}
      scale={7}
      size={2.5}
      speed={0.4}
      opacity={0.5}
      color="#38bdf8"
    />
  );
}
