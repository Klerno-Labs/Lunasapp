"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Island from "./Island";
import SubjectPortal from "./SubjectPortal";
import { getSubjects } from "@/lib/subjects";
import { ringPositions, palette } from "./helpers";

export default function WorldScene({
  accentColor,
}: {
  accentColor?: string;
}) {
  const subjects = getSubjects();
  const positions = ringPositions(subjects.length, 4);

  return (
    <Canvas shadows camera={{ position: [0, 4, 9], fov: 50 }}>
      <color attach="background" args={[palette.midnight]} />
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-4, 6, -3]} intensity={0.7} />

      <Suspense fallback={null}>
        <Environment preset="sunset" />
      </Suspense>

      <Island position={[0, 0, 0]} scale={1.6} />

      {subjects.map((subject, idx) => (
        <group key={subject.slug}>
          <Island position={positions[idx]} scale={0.9} />
          <SubjectPortal
            subject={subject}
            position={[positions[idx][0], positions[idx][1] + 0.6, positions[idx][2]]}
            accent={accentColor}
          />
        </group>
      ))}

      <OrbitControls maxPolarAngle={Math.PI / 2} minDistance={6} maxDistance={12} enablePan={false} />
    </Canvas>
  );
}
