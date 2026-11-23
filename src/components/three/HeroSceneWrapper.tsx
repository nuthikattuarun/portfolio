"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

// Fallback Skeleton when 3D is initializing or on older devices
function SceneSkeleton() {
  return (
    <div className="w-full h-full min-h-[380px] flex items-center justify-center relative">
      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Ambient Pulsing Pastel Rings */}
        <div className="absolute inset-0 rounded-full border border-[#5B5CF0]/15 animate-ping opacity-30" />
        <div className="absolute inset-4 rounded-full border border-[#FF7A59]/20 animate-pulse" />
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#E4E0FF] to-[#FFE1D3] blur-xl opacity-60 animate-pulse" />
      </div>
    </div>
  );
}

const DynamicHeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <SceneSkeleton />,
});

export function HeroSceneWrapper() {
  return (
    <Suspense fallback={<SceneSkeleton />}>
      <DynamicHeroScene />
    </Suspense>
  );
}
