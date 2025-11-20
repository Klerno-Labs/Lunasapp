"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";
import { palette } from "./helpers";

interface IslandProps {
  position?: [number, number, number];
  scale?: number;
}

export default function Island({ position = [0, 0, 0], scale = 1 }: IslandProps) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.05;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <cylinderGeometry args={[1.4, 1.6, 0.6, 8]} />
      <meshStandardMaterial color={palette.gelatin} roughness={0.9} />
    </mesh>
  );
}
