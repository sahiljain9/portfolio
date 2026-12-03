import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";

export default function HeroSculpture() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.x += delta * 0.15;
    meshRef.current.rotation.y += delta * 0.25;

    meshRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1.15, 0.36, 180, 32, 2, 3]} />

      <meshPhysicalMaterial
        color="#C7CBD1"
        metalness={0.92}
        roughness={0.2}
        clearcoat={1}
        clearcoatRoughness={0.15}
        envMapIntensity={1.8}
      />
    </mesh>
  );
}
