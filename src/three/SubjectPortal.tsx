"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";
import { Text } from "@react-three/drei";
import { useRouter } from "next/navigation";
import type { SubjectConfig } from "@/types/game";
import { palette } from "./helpers";

interface SubjectPortalProps {
  subject: SubjectConfig;
  position: [number, number, number];
  accent?: string;
}

export default function SubjectPortal({ subject, position, accent }: SubjectPortalProps) {
  const ref = useRef<Mesh>(null);
  const router = useRouter();
  const [hovered, setHovered] = useState(false);
  const color = accent ?? palette.buttercup;

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.01;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.1;
  });

  return (
    <group position={position}>
      <mesh
        ref={ref}
        onClick={() => router.push(`/subject/${subject.slug}`)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial
          color={hovered ? color : palette.babypink}
          emissive={hovered ? color : "#000"}
          emissiveIntensity={hovered ? 0.4 : 0}
        />
      </mesh>
      <Text
        position={[0, -1.2, 0]}
        fontSize={0.35}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.01}
        outlineColor={palette.midnight}
      >
        {subject.icon}
      </Text>
    </group>
  );
}
