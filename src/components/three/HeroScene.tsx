"use client";

import React, { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { PastelShapes } from "./PastelShapes";

export default function HeroScene() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMouse({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        {/* Soft Studio Lighting tailored for Pastel Glass */}
        <ambientLight intensity={1.1} />
        <directionalLight position={[10, 12, 8]} intensity={1.5} color="#FFFFFF" />
        <pointLight position={[-8, 6, 4]} intensity={1.2} color="#E4E0FF" />
        <pointLight position={[8, -6, 4]} intensity={1.2} color="#FFE1D3" />
        <pointLight position={[0, -8, 6]} intensity={0.9} color="#D8F5EA" />

        <PastelShapes mouse={mouse} />
      </Canvas>
    </div>
  );
}
