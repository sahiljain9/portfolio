import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function NeuralDust({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const array = new Float32Array(240 * 3);

    for (let i = 0; i < 240; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.7 + Math.random() * 0.8;

      array[i * 3] = Math.cos(angle) * radius;
      array[i * 3 + 1] = Math.sin(angle) * radius;
      array[i * 3 + 2] =
        (Math.random() - 0.5) * 1.5;
    }

    return array;
  }, []);

  useFrame((state) => {
    if (ref.current && !reducedMotion) {
      ref.current.rotation.z =
        state.clock.elapsedTime * 0.035;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#7793B7"
        size={0.018}
        transparent
        opacity={0.65}
        depthWrite={false}
      />
    </points>
  );
}
