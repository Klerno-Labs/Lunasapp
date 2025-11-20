"use client";

import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { palette } from "./helpers";

interface AvatarModelProps {
  bodyId: string;
  hairId: string;
  outfitId: string;
  petId?: string;
  simple?: boolean;
}

export default function AvatarModel({ bodyId, hairId, outfitId, petId, simple }: AvatarModelProps) {
  const bodyScale =
    bodyId === "body-tall" ? [1, 1.3, 1] : bodyId === "body-round" ? [1.2, 1.1, 1.2] : [1.1, 1.1, 1.1];
  const hairHeight = hairId === "hair-spiky" ? 0.85 : 0.6;
  const petVisible = !!petId && petId !== "pet-none";

  return (
    <Canvas camera={{ position: [0, 1.5, simple ? 3.2 : 4], fov: simple ? 55 : 50 }}>
      <color attach="background" args={["#0A0B1A"]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 3]} intensity={0.9} />
      <group position={[0, -0.5, 0]}>
        <Body scale={bodyScale as [number, number, number]} />
        <Head />
        <Hair height={hairHeight} id={hairId} />
        <Outfit id={outfitId} />
        {petVisible && <Pet id={petId as string} />}
      </group>
      <OrbitControls enablePan={false} minDistance={3} maxDistance={6} />
    </Canvas>
  );
}

function Body({ scale }: { scale: [number, number, number] }) {
  return (
    <mesh position={[0, -0.2, 0]} scale={scale}>
      <capsuleGeometry args={[0.8, 1.5, 8, 16]} />
      <meshStandardMaterial color={palette.babypink} />
    </mesh>
  );
}

function Head() {
  return (
    <mesh position={[0, 0.8, 0]}>
      <sphereGeometry args={[0.6, 16, 16]} />
      <meshStandardMaterial color={palette.buttercup} />
    </mesh>
  );
}

function Hair({ height, id }: { height: number; id: string }) {
  const color = id === "hair-spiky" ? palette.gelatin : "#F472B6";
  return (
    <mesh position={[0, 1.25, 0]}>
      <cylinderGeometry args={[0.4, 0.6, height, 12]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Outfit({ id }: { id: string }) {
  const color = useMemo(() => {
    if (id === "outfit-hero") return "#6EE7B7";
    if (id === "outfit-comfy") return "#93C5FD";
    return "#E0BBE4";
  }, [id]);
  return (
    <mesh position={[0, -0.4, 0]} scale={[1.05, 1.05, 1.05]}>
      <capsuleGeometry args={[0.85, 1.1, 8, 16]} />
      <meshStandardMaterial color={color} transparent opacity={0.9} />
    </mesh>
  );
}

function Pet({ id }: { id: string }) {
  const isStar = id === "pet-star";
  const color = isStar ? "#FDE68A" : id === "pet-cloud" ? "#A5F3FC" : "#C4B5FD";
  const emissive = isStar ? "#F59E0B" : "#6366F1";
  return (
    <mesh position={[1.2, 0.5, 0]}>
      <sphereGeometry args={[0.3, 12, 12]} />
      <meshStandardMaterial color={color} emissiveIntensity={0.3} emissive={emissive} />
    </mesh>
  );
}
