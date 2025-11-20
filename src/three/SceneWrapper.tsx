"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const WorldScene = dynamic(() => import("./WorldScene"), { ssr: false });

export default function SceneWrapper({ accentColor }: { accentColor?: string }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-midnight/80">
      <Suspense
        fallback={
          <div className="h-80 flex items-center justify-center text-white/70">
            Loading 3D world...
          </div>
        }
      >
        <div className="h-80 md:h-[480px]">
          <WorldScene accentColor={accentColor} />
        </div>
      </Suspense>
    </div>
  );
}
