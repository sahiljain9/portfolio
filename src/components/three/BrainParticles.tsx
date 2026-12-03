import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function BrainParticles() {
  const particles = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(180 * 3);

    for (let i = 0; i < 180; i++) {
      const angle = i * 2.399963;
      const y = Math.sin(i * 1.73);
      const radius = 1.65 + (i % 13) * 0.045;

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = y * 1.7;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }

    const result = new THREE.BufferGeometry();

    result.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    return result;
  }, []);

  useFrame((_, delta) => {
    if (particles.current) {
      particles.current.rotation.y += delta * 0.035;
    }
  });

  return (
    <points ref={particles} geometry={geometry}>
      <pointsMaterial
        color="#94A3B8"
        size={0.018}
        transparent
        opacity={0.45}
        depthWrite={false}
      />
    </points>
  );
}
