import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function PhotoNeuralDust({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const result = new Float32Array(900 * 3);

    for (let i = 0; i < 900; i++) {
      result[i * 3] =
        (Math.random() - 0.5) * 4.4;

      result[i * 3 + 1] =
        (Math.random() - 0.5) * 4.6;

      result[i * 3 + 2] =
        (Math.random() - 0.5) * 1.8;
    }

    return result;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return;

    ref.current.rotation.y =
      Math.sin(clock.elapsedTime * 0.2) * 0.15;

    ref.current.position.y =
      Math.sin(clock.elapsedTime * 0.4) * 0.08;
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
        color="#568BCB"
        size={0.018}
        transparent
        opacity={0.28}
        depthWrite={false}
      />
    </points>
  );
}
